//function to convert to CMYK colour space conversion
function convertToCMYK(img){

    var colourSpaceCMYKImg = createImage(img.width, img.height);
    colourSpaceCMYKImg.loadPixels();
  
    //load the image pixel values into the array pixels
    img.loadPixels();
  
    //iterates over the pixels
    for(var y = 0; y < img.height; y++){
      for(var x = 0; x < img.width; x++){
  
        var pixelIndex = ((img.width * y) + x) * 4;
        var pixelRed = img.pixels[pixelIndex + 0];
        var pixelGreen = img.pixels[pixelIndex + 1];
        var pixelBlue = img.pixels[pixelIndex + 2];
      
        var cmyk = rgbToCMYK(pixelRed, pixelGreen, pixelBlue);
  
        //display the cyan as red, magenta as green, yellow as blue, and black as..
        colourSpaceCMYKImg.pixels[pixelIndex + 0] = cmyk[0] * 255;
        colourSpaceCMYKImg.pixels[pixelIndex + 1] = cmyk[1] * 255;
        colourSpaceCMYKImg.pixels[pixelIndex + 2] = cmyk[2] * 255;
        colourSpaceCMYKImg.pixels[pixelIndex + 3] = cmyk[3] * 255;
      }
    } 
  
    colourSpaceCMYKImg.updatePixels();
    return colourSpaceCMYKImg;
  }
  
  //function to conver the rgb image to CMYK
  function rgbToCMYK(r, g, b){
  
    //normalize RGB values to the range [0, 1]
    var normalizeR = r / 255;
    var normalizeG = g / 255;
    var normalizeB = b / 255;
  
    //CMYK conversion algorithm
    var k = 1 - Math.max(normalizeR, normalizeG, normalizeB);
    var c = (1 - normalizeR - k) / (1 - k);
    var m = (1 - normalizeG - k) / (1 - k);
    var y = (1 - normalizeB - k) / (1 - k);
  
    //return the CMYK values as an array
    return[c, m, y, k];
  }
  
  //function to convert RGB image to HSL colour space
  function convertToHSL(img){
    var hslImg = createImage(img.width, img.height);
    hslImg.loadPixels();
  
    img.loadPixels();
  
    //iterates over the pixels
    for(var y=0; y <img.height; y++){
      for(var x=0; x < img.height; x++){
  
        var pixelIndex = ((img.width * y) + x) * 4;
        var pixelRed = img.pixels[pixelIndex + 0];
        var pixelGreen = img.pixels[pixelIndex + 1];
        var pixelBlue = img.pixels[pixelIndex + 2];
  
        var hsl = rgbToHSL(pixelRed, pixelGreen, pixelBlue);
  
        //sets the HSL values to pixels
        hslImg.pixels[pixelIndex + 0] = hsl[0];//Hue
        hslImg.pixels[pixelIndex + 1] = hsl[1];//Saturation
        hslImg.pixels[pixelIndex + 2] = hsl[2];//Lightness
        hslImg.pixels[pixelIndex + 3] = img.pixels[pixelIndex + 3];//Alpha
      }
    }
  
    hslImg.updatePixels();
    return hslImg;
  }
  
  //function to convert RGB to HSL
  function rgbToHSL(r, g, b){
  
    //normalise the RGB values to the range [0, 1]
    var normaliseR = r / 255;
    var normaliseG = g / 255;
    var normaliseB = b / 255;
  
    //find the maximum and minimum values of the RGB image
    var max = Math.max(normaliseR, normaliseG, normaliseB);
    var min = Math.min(normaliseR, normaliseG, normaliseB);
  
    //calculate the lightness
    var lightness = (max + min) / 2;
  
    var hue, saturation;
  
    //check for achromatic colours (where R , G and B are all equal)
    if(max == min){
  
      hue = 0; //Hue is 0  for achromatic colours
      saturation = 0;
    }else{
  
      //calculate the saturation
      saturation = lightness > 0.5 ? (max - min) / (2 - max -min) : (max -min) / (max + min);
  
      //calculate the hue
      switch(max){
  
        case normaliseR:
          hue = (normaliseG - normaliseB) / (max - min) + (normaliseG < normaliseB ? 6 : 0);
          break;
        
        case normaliseG:
          hue = (normaliseB - normaliseR) / (max - min) + 2;
          break;
  
        case normaliseB:
          hue = (normaliseR - normaliseG) / (max - min) + 4;
          break;
      }
  
      hue /= 6;
    }
  
    return [hue * 255, saturation * 255, lightness * 255];
    
  }
  
  function convertToCMYKAdjust(img, conversionAmountCMYK){
  
    var colourSpaceCMYKImg = createImage(img.width, img.height);
    colourSpaceCMYKImg.loadPixels();
  
    img.loadPixels();
  
    //iterates over the pixels
    for(var y = 0; y < img.height; y++){
      for(var x = 0; x < img.width; x++){
  
        var pixelIndex = ((img.width * y) + x) * 4;
        var pixelRed = img.pixels[pixelIndex + 0];
        var pixelGreen = img.pixels[pixelIndex + 1];
        var pixelBlue = img.pixels[pixelIndex + 2];
  
        var cmyk = rgbToCMYK(pixelRed, pixelGreen ,pixelBlue);
  
        //adjust the conversion amount based on the slider value
        cmyk = cmyk.map(value => value * conversionAmountCMYK);
  
        //display the cyan as red, magenta as green, yellow as blue, and black as...
        colourSpaceCMYKImg.pixels[pixelIndex + 0] = cmyk[0] * 255;
        colourSpaceCMYKImg.pixels[pixelIndex + 1] = cmyk[1] * 255;
        colourSpaceCMYKImg.pixels[pixelIndex + 2] = cmyk[2] * 255;
        colourSpaceCMYKImg.pixels[pixelIndex + 3] = cmyk[3] * 255;
      }
    }
  
    colourSpaceCMYKImg.updatePixels();
    return colourSpaceCMYKImg;
  }
  
  function convertToHSLAdjust(img, conversionAmountHSL){
  
    var colourSpaceHSLImg = createImage(img.width, img.height);
    colourSpaceHSLImg.loadPixels();
  
    img.loadPixels();
  
    //iterates over the pixels
    for(var y=0; y <img.height; y++){
      for(var x=0; x < img.height; x++){
  
        var pixelIndex = ((img.width * y) + x) * 4;
        var pixelRed = img.pixels[pixelIndex + 0];
        var pixelGreen = img.pixels[pixelIndex + 1];
        var pixelBlue = img.pixels[pixelIndex + 2];
  
        var hsl = rgbToHSL(pixelRed, pixelGreen, pixelBlue);
  
        hsl = hsl.map(value => value * conversionAmountHSL);
  
        //sets the HSL values to pixels
        colourSpaceHSLImg.pixels[pixelIndex + 0] = hsl[0];//Hue
        colourSpaceHSLImg.pixels[pixelIndex + 1] = hsl[1];//Saturation
        colourSpaceHSLImg.pixels[pixelIndex + 2] = hsl[2];//Lightness
        colourSpaceHSLImg.pixels[pixelIndex + 3] = img.pixels[pixelIndex + 3];//Alpha
      }
    }
  
    colourSpaceHSLImg.updatePixels();
    return colourSpaceHSLImg;
  }