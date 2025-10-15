function imageSegmentation(img) {

    try {

      var segmentImageRef = createImage(img.width, img.height);
      segmentImageRef.copy(img, 0, 0, img.width, img.height, 0, 0, img.width, img.height);
      segmentImageRef.loadPixels();
  
      //initialise the colour channel images with the same size
      var redImg = createImage(segmentImageRef.width, segmentImageRef.height);
      redImg.loadPixels();
      var greenImg = createImage(segmentImageRef.width, segmentImageRef.height);
      greenImg.loadPixels();
      var blueImg = createImage(segmentImageRef.width, segmentImageRef.height);
      blueImg.loadPixels();
    
      //iterate over the pixels
      for(var y=0; y < segmentImageRef.height; y++){
          for(var x=0; x < segmentImageRef.width; x++){
    
              var pixelIndex = ((segmentImageRef.width * y) + x) * 4;
              var pixelRed = segmentImageRef.pixels[pixelIndex + 0];
              var pixelGreen = segmentImageRef.pixels[pixelIndex + 1];
              var pixelBlue = segmentImageRef.pixels[pixelIndex + 2];
    
              //this is for the red channel
              if(redSlider.value() < pixelRed){
    
                pixelRed = 0;
              }
              redImg.pixels[pixelIndex + 0] = pixelRed;
              redImg.pixels[pixelIndex + 1] = 0;
              redImg.pixels[pixelIndex + 2] = 0;
              redImg.pixels[pixelIndex + 3] = 255;
    
              //this is for the green channel
              if(greenSlider.value() < pixelGreen){
    
                pixelGreen = 0;
              }
              greenImg.pixels[pixelIndex + 0] = 0;
              greenImg.pixels[pixelIndex + 1] = pixelGreen;
              greenImg.pixels[pixelIndex + 2] = 0;
              greenImg.pixels[pixelIndex + 3] = 255;
    
              //this is for the blue channel
              if(blueSlider.value() < pixelBlue){
    
                pixelBlue = 0;
              }
              blueImg.pixels[pixelIndex + 0] = 0;
              blueImg.pixels[pixelIndex + 1] = 0;
              blueImg.pixels[pixelIndex + 2] = pixelBlue;
              blueImg.pixels[pixelIndex + 3] = 255;
          }
      }
      redImg.updatePixels();
      greenImg.updatePixels();
      blueImg.updatePixels();
    
      console.log("segmentation has been successful!");
  
      //returns the colour new colour images
      return [redImg, greenImg, blueImg];
    }catch{
      console.log("could not segment the image!");
    } 
  }

  function processColorChannels(img)  {

    //initialise the colour channel images with the same size
    var redChannelImg = createImage(img.width, img.height);
    var greenChannelImg = createImage(img.width, img.height);
    var blueChannelImg = createImage(img.width, img.height);
  
    //load the pixels of the input image
    img.loadPixels();
  
    //iterate through each pixel and extract colour channels
    for(var y=0; y < img.height; y++){
      for (var x=0; x < img.width; x++){
      
        //set the variables
        var pixelIndex = (x + y * img.width) * 4;
        var pixelRed = img.pixels[pixelIndex + 0];
        var pixelGreen = img.pixels[pixelIndex + 1];
        var pixelBlue = img.pixels[pixelIndex + 2];
  
        //set the pixel values for each colour channels image
        redChannelImg.set(x, y, color(pixelRed, 0, 0));
        greenChannelImg.set(x, y, color(0, pixelGreen, 0));
        blueChannelImg.set(x, y, color(0, 0, pixelBlue));

        //this is for the red channel
        redChannelImg.pixels[pixelIndex + 0] = pixelRed;
        redChannelImg.pixels[pixelIndex + 1] = 0;
        redChannelImg.pixels[pixelIndex + 2] = 0;
        redChannelImg.pixels[pixelIndex + 3] = 255;

        //this is for the green channel
        greenChannelImg.pixels[pixelIndex + 0] = 0;
        greenChannelImg.pixels[pixelIndex + 1] = pixelGreen;
        greenChannelImg.pixels[pixelIndex + 2] = 0;
        greenChannelImg.pixels[pixelIndex + 3] = 255;

        //this is for the blue channel
        blueChannelImg.pixels[pixelIndex + 0] = 0;
        blueChannelImg.pixels[pixelIndex + 1] = 0;
        blueChannelImg.pixels[pixelIndex + 2] = pixelBlue;
        blueChannelImg.pixels[pixelIndex + 3] = 255;
      }
    }
  
    //update the pixels for each colour channel
    redChannelImg.updatePixels();
    greenChannelImg.updatePixels();
    blueChannelImg.updatePixels();
  
    //return the colour new colour images
    return [redChannelImg, greenChannelImg, blueChannelImg];
  }