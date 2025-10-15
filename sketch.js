//Commentary
//For this assignment, I used a button to capture the image from the video. Using this image I stored as a buffer image. 
//Then by using a variable as the buffer image I was able to apply different image segmentations, color space conversions 
//and using sliders to control the intensity of those effects. Firstly I will explain about greyscale. I created a function 
//that is processed the image that is passed to it and returns a new greyscale image. This function is being called in the 
//draw function. For this function, it loads the image and retrieves the red, green and blue pixels and find the average of 
//those pixels and updates the new image with those values which allows the image to be updated as a greyscale image.  
//Secondly I will explain about the image segmentation and the sliders to control the image segmentations. The image 
//segmentation is done by only showing the red or green or blue channel depending on what channel you want to display. 
//Then the slider will control the intensity of the channel and how much of the particular color channel is being displayed. 
//Thirdly, I will explain about the 2 algorithms that I chose for color space conversion. The two algorithms that chose are CMYK 
//and HSL. For CMYK, the image is being loaded and the red, green and blue pixel values are received. Then a normalization 
//technique is used to update the pixels to display the new CMYK values. This will then be updated to the image and returned as 
//a CMYK image. As for HSL color conversion, also retrieves the pixel values, it does some normalization but now the saturation 
//and the hue is being changed on the image. After processing is done the new HSL image is being displayed. Lastly, I will 
//explain on my extension for this assignment. I have done another face detection. Instead of displaying grayscale and other 
//techniques on the specified grid I did another face detection on the top left corner. And based on the buttons being pressed 
//the red, blue or green color channel is being displayed where the face is being detected. This is a bit more challenging as 
//it allows the algorithm to detect two faces onto the canvas. For this extension I had to make a new copy of the image and 
//apply the face detection algorithm to display the image at a new position such that two face detection can happen at the same 
//time.

//canvas related
let video;
let canvasX;
let canvasY;
let currRGBChannel = 'red';
let currFilterChannel = 'grey';

//images related
let capturedImg;
let grayScaleImg;
let colourSpaceCMYKImg;
let colourSpaceHSLImg;
let sliderColourSpaceCMYKImg;
let sliderColourSpaceHSLImg;
let detectedFaceImg;
let rgbDetectedFaceImg;

//sliders
let lastSliderValue = 0;
let redSlider;
let greenSlider;
let blueSlider;
let CMYKSlider;
let HSLSlider;

//variables for face detection
let detector;
let classifier = objectdetect.frontalface;

//checks for video and image loaded
let imageLoaded = false;
let videoLoaded = false;

//buttons
let saveBtn;
let redFaceDetectionBtn;
let greenFaceDectectionBtn;
let blueFaceDetectionBtn;
let grayScaleBtn;
let blurBtn;
let CMYKBtn;
let pixelatedBtn;

function setup()  {

  let canvas = createCanvas(160 * 3, 120 * 5);
  canvasX = (windowWidth - width) / 2;
  canvasY = (windowHeight - height) /2;
  canvas.position(canvasX, canvasY);
  
  pixelDensity(1);

  //create a video capture object
  video = createCapture(VIDEO);
  video.hide();
  video.elt.addEventListener('loadedmetadata', function(){
    console.log("The video has been loaded!");
  });

  //button to capture current image
  saveBtn = createButton('Take photo');
  saveBtn.mousePressed(captureAndSave);
  saveBtn.mousePressed(() => captureFaceRGBDetection('red'));
  saveBtn.mousePressed(() => captureFilterFaceDetection('grey'));
  saveBtn.position(width - 400, height - 300);

  //buttons to change the channel for face detection
  redFaceDetectionBtn = createButton('red channel');
  redFaceDetectionBtn.mousePressed(() => captureFaceRGBDetection('red'));
  redFaceDetectionBtn.position(width - 300, height - 300);

  greenFaceDetectionBtn = createButton('green channel');
  greenFaceDetectionBtn.mousePressed(() => captureFaceRGBDetection('green'));
  greenFaceDetectionBtn.position(width - 400, height - 250);

  blueFaceDetectionBtn = createButton('blue channel');
  blueFaceDetectionBtn.mousePressed(() => captureFaceRGBDetection('blue'));
  blueFaceDetectionBtn.position(width - 400, height - 200);

  grayScaleBtn = createButton('grayscale channel');
  grayScaleBtn.mousePressed(() => captureFilterFaceDetection('grey'));
  grayScaleBtn.position(width - 150, height - 300);

  blurBtn = createButton('blur channel');
  blurBtn.mousePressed(() => captureFilterFaceDetection('blur'));
  blurBtn.position(width -300, height - 250);

  CMYKBtn = createButton('CMYK channel');
  CMYKBtn.mousePressed(() => captureFilterFaceDetection('CMYK'));
  CMYKBtn.position(width -300, height - 200);

  pixelatedBtn = createButton('pixelated channel');
  pixelatedBtn.mousePressed(() => captureFilterFaceDetection('pixelated'));
  pixelatedBtn.position(width -150, height - 200);

  //checks if there is a previously saved image in local storage
  let storedImage = localStorage.getItem('capturedImage');

  if(storedImage) {

    let img = createImage(storedImage);
    img.size(320, 240);
    img.position(0, 0);
  }

  //sliders to control RGB, CMYK, HSL color channels
  redSlider = createSlider(0, 256, 125);
  redSlider.parent('redSlider');

  greenSlider = createSlider(0, 256, 125);
  greenSlider.parent('greenSlider');

  blueSlider = createSlider(0, 256, 125);
  blueSlider.parent('blueSlider');

  CMYKSlider = createSlider(0, 256, 125);
  CMYKSlider.parent('CMYKSlider');

  HSLSlider = createSlider(0, 256, 125);
  HSLSlider.parent('HSLSlider');

  //variables for face detection
  var scaleFactor = 1.2;
  detector = new objectdetect.detector(width, height, scaleFactor, classifier);
}

//checks if image has been loaded
function imageLoadedCallback()  {
  imageLoaded = true;
  img.loadPixels();
}

function draw() {

  background(0);
  image(video, 0, 0);

  if(grayScaleImg){

    image(grayScaleImg, 160, 0, 160, 120);
  }

  if(capturedImg){

    let conversionAmountCMYK = CMYKSlider.value();
    let conversionAmountHSL = HSLSlider.value();

    //sets the colour channels with the sam size
    [redChannelImg, greenChannelImg, blueChannelImg] = processColorChannels(capturedImg);

    //sets the colour channels with the sam size
    [redImg, greenImg, blueImg] = imageSegmentation(capturedImg);

    //display the new image as CMYK colour space conversion
    colourSpaceCMYKImg = convertToCMYK(capturedImg);

    colourSpaceHSLImg = convertToHSL(capturedImg);

    //display the new image as CMYK colour space conversion
    sliderColourSpaceCMYKImg = convertToCMYKAdjust(capturedImg, conversionAmountCMYK);
    sliderColourSpaceHSLImg = convertToHSLAdjust(capturedImg, conversionAmountHSL);

    image(capturedImg, 0, 0, 160, 120);

    //display the image for second webcam image
    image(capturedImg, 0, 360, 160, 120);

    //display the split colour channels
    image(redChannelImg, 0, 120, 160, 120);
    image(greenChannelImg, 160, 120, 160, 120);
    image(blueChannelImg, 320, 120, 160, 120);

    //display the split colour channels
    image(redImg, 0, 240, 160, 120);
    image(greenImg, 160, 240, 160, 120);
    image(blueImg, 320, 240, 160, 120);

    image(colourSpaceCMYKImg, 160, 360, 160, 120);
    image(colourSpaceHSLImg, 320, 360, 160, 120);
    image(sliderColourSpaceCMYKImg, 160, 480, 160, 120);
    image(sliderColourSpaceHSLImg, 320, 480, 160, 120);
  }

  if(videoLoaded) {

    image(detectedFaceImg, 0, 480, 160, 120);
    image(rgbDetectedFaceImg, 320, 0, 160, 120);
  }else {
    console.log("not able to print detected face image!");
  }
}

function captureAndSave() {
  capturedImg = createImage(video.width, video.height);
  capturedImg.copy(video, 0, 0, video.width, video.height, 0, 0, video.width, video.height);
  grayScaleImg = greyScaleFilter(capturedImg);

  try{

    let imgData = grayScaleImg.canvas.toDataURL();
    localStorage.setItem('CapturedImage', imgData);
  }catch  {
    console.log("picture not be saved!");
  }
}