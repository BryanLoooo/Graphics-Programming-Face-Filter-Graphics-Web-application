var matrix = [
  [1/64, 1/64, 1/64, 1/64, 1/64, 1/64, 1/64, 1/64],
  [1/64, 1/64, 1/64, 1/64, 1/64, 1/64, 1/64, 1/64],
  [1/64, 1/64, 1/64, 1/64, 1/64, 1/64, 1/64, 1/64],
  [1/64, 1/64, 1/64, 1/64, 1/64, 1/64, 1/64, 1/64],
  [1/64, 1/64, 1/64, 1/64, 1/64, 1/64, 1/64, 1/64],
  [1/64, 1/64, 1/64, 1/64, 1/64, 1/64, 1/64, 1/64],
  [1/64, 1/64, 1/64, 1/64, 1/64, 1/64, 1/64, 1/64],
  [1/64, 1/64, 1/64, 1/64, 1/64, 1/64, 1/64, 1/64]
];

function greyScaleFilter(img)
{
    try{
    var greyImage = createImage(img.width, img.height);
    greyImage.copy(img, 0, 0, img.width, img.height, 0, 0, img.width, img.height);

    greyImage.loadPixels();
    //this line loops through all the pixels to create the grayscale image
    for(var y = 0; y < img.height; y++){
        for(var x = 0; x < img.width; x++){
  
          var pixelIndex = ((greyImage.width * y) + x) * 4;
          var pixelRed = greyImage.pixels[pixelIndex + 0];
          var pixelGreen = greyImage.pixels[pixelIndex + 1];
          var pixelBlue = greyImage.pixels[pixelIndex + 2];
          var pixelAlpha = greyImage.pixels[pixelIndex + 3];
          var ave = (pixelRed + pixelGreen + pixelBlue) / 3;

          //set the RGB to ave values
          greyImage.pixels[pixelIndex + 0] = ave;
          greyImage.pixels[pixelIndex + 1] = ave;
          greyImage.pixels[pixelIndex + 2] = ave;
          greyImage.pixels[pixelIndex + 3] = pixelAlpha;

          //checks if any channel exceeds 255
          if(pixelRed > 255 || pixelGreen > 255 || pixelBlue > 255){

            console.log("Note: RGB values have exceeded 255!");

            //set all the channels to 0
            greyImage.pixels[pixelIndex + 0] = 0;
            greyImage.pixels[pixelIndex + 1] = 0;
            greyImage.pixels[pixelIndex + 2] = 0;
            greyImage.pixels[pixelIndex + 3] = pixelAlpha;
          }
        }
      }
      for(var y = 0; y < img.height; y++){
        for(var x = 0; x < img.width; x++){

          var pixelIndex = ((greyImage.width * y) + x) * 4;
          var pixelGrey = greyImage.pixels[pixelIndex + 0];

          pixelGrey = pixelGrey * 1.2;

          pixelGrey = constrain(pixelGrey, 0, 255);

          //set the RGB to ave values
          greyImage.pixels[pixelIndex + 0] = pixelGrey;
          greyImage.pixels[pixelIndex + 1] = pixelGrey;
          greyImage.pixels[pixelIndex + 2] = pixelGrey;

          //checks if any channel exceeds 255
          if(pixelGrey > 255){

            console.log("Note: RGB values have exceeded 255!");

            //set all the channels to 0
            greyImage.pixels[pixelIndex + 0] = 0;
            greyImage.pixels[pixelIndex + 1] = 0;
            greyImage.pixels[pixelIndex + 2] = 0;
            greyImage.pixels[pixelIndex + 3] = pixelAlpha;
          }
        }
      }

      greyImage.updatePixels();
      console.log("grayscale filter has been applied!");

      return greyImage;

    }catch{

        console.log("grayscale could not be applied!");
    }
}

function convolution(x, y, matrix, matrixSize, img){
  var totalRed = 0.0;
  var totalGreen = 0.0;
  var totalBlue= 0.0;
  var offset = floor(matrixSize / 2);

  //convolution matrix loop
  for(var i=0; i <matrixSize; i++){
    for(var j=0; j <matrixSize; j++){

      //get pixel loc within convolution matrix
      var xloc = x + i - offset;
      var yloc = y + j - offset;
      var index = (xloc + img.width * yloc) * 4;

      //ensure we dont address a pixel that does not exist
      index = constrain(index, 0, img.pixels.length -1);

      //multiply all values with the mask and sun up
      totalRed += img.pixels[index + 0] * matrix[i][j];
      totalGreen += img.pixels[index + 1] * matrix[i][j];
      totalBlue += img.pixels[index + 2] * matrix[i][j];
    }
  }

  //return the new color as an array
  return [totalRed, totalGreen, totalBlue];
}

function radialBlurFilter(imgIn, matrix, dynBlur){

    imgIn.loadPixels();
    var matrixSize = matrix.length;

    for(var x=0; x < imgIn.width; x++){
      for(var y=0; y <imgIn.height; y++){

        //variables
        var pixelIndex = ((imgIn.width * y) + x) * 4;
        var oldRed = imgIn.pixels[pixelIndex + 0];
        var oldGreen = imgIn.pixels[pixelIndex + 1];
        var oldBlue = imgIn.pixels[pixelIndex + 2];

        var c = convolution(x, y, matrix, matrixSize, imgIn);

        var blurFactor = (dynBlur > 0.5) ? map(dynBlur, 0.5, 1, 0, 1) :  map(dynBlur, 0, 0.5, 1, 0)

        //var mouseDist = abs(dist(x, y, mouseX, mouseY));
        //var dynBlur = map(mouseDist, 100, 300, 0, 1);
        //dynBlur = constrain(dynBlur, 0, 1);

        var newRed = c[0] * blurFactor + oldRed *(1-blurFactor);
        var newGreen = c[1] * blurFactor + oldGreen *(1- blurFactor);
        var newBlue =  c[2] * blurFactor + oldBlue * (1 - blurFactor);

        imgIn.pixels[pixelIndex + 0] = newRed;
        imgIn.pixels[pixelIndex + 1] = newGreen;
        imgIn.pixels[pixelIndex + 2] = newBlue;

        //console.log("current blur value : " + dynBlur);
      }
    }
    imgIn.updatePixels();
    return imgIn;
}


function handleSliderInteraction(){
  
  //prints out when the user clicks onto the slider
  console.log("Slider released! Addutional actions can be performed here!");
}