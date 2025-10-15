const pixelatedSize = 10;

function captureFaceRGBDetection(currRGBChannel)  {

    console.log("This is the current color channel: " + currRGBChannel);
    switch(currRGBChannel){
      case 'red':
        //capture a still image from the video feed
        rgbDetectedFaceImg = createImage(width, height);
        rgbDetectedFaceImg.copy(video, 0, 0, video.width, video.height, 0, 0, width, height);
        videoLoaded = true;
  
        //detect the faces in the captured image
        faces = detector.detect(rgbDetectedFaceImg.canvas);
  
        //apply face processing to the captured image
        rgbDetectedFaceImg.loadPixels();
        for(var i=0; i<faces.length; i++){
  
          var face = faces[i];
  
          if(face[4] > 4){
  
            processRedPixels(int(face[0]), int(face[1]), int(face[2]), int(face[3]));
          }
        }
  
          rgbDetectedFaceImg.updatePixels();
  
          console.log("Current color channel is: " + currRGBChannel);
          break;
      case 'green':
        //capture a still image from the video feed
        rgbDetectedFaceImg = createImage(width, height);
        rgbDetectedFaceImg.copy(video, 0, 0, video.width, video.height, 0, 0, width, height);
        videoLoaded = true;
  
        //detect the faces in the captured image
        faces = detector.detect(rgbDetectedFaceImg.canvas);
  
        //apply face processing to the captured image
        rgbDetectedFaceImg.loadPixels();
        for(var i=0; i<faces.length; i++){
  
          var face = faces[i];
  
          if(face[4] > 4){
  
            processGreenPixels(int(face[0]), int(face[1]), int(face[2]), int(face[3]));
          }
        }
  
        rgbDetectedFaceImg.updatePixels();
        console.log("Current color channel is: " + currRGBChannel);
        break;
  
      case 'blue':
        //capture a still image from the video feed
        rgbDetectedFaceImg = createImage(width, height);
        rgbDetectedFaceImg.copy(video, 0, 0, video.width, video.height, 0, 0, width, height);
        videoLoaded = true;
  
        //detect the faces in the captured image
        faces = detector.detect(rgbDetectedFaceImg.canvas);
  
        //apply face processing to the captured image
        rgbDetectedFaceImg.loadPixels();
        for(var i=0; i<faces.length; i++){
  
          var face = faces[i];
  
          if(face[4] > 4){
  
            processBluePixels(int(face[0]), int(face[1]), int(face[2]), int(face[3]));
          }
        }
  
        rgbDetectedFaceImg.updatePixels();
        console.log("Current color channel is: " + currRGBChannel);
        default:
            //capture a still image from the video feed
            rgbDetectedFaceImg = createImage(width, height);
            rgbDetectedFaceImg.copy(video, 0, 0, video.width, video.height, 0, 0, width, height);
            videoLoaded = true;
      
            //detect the faces in the captured image
            faces = detector.detect(rgbDetectedFaceImg.canvas);
      
            //apply face processing to the captured image
            rgbDetectedFaceImg.loadPixels();
            for(var i=0; i<faces.length; i++){
      
              var face = faces[i];
      
              if(face[4] > 4){
      
                processBluePixels(int(face[0]), int(face[1]), int(face[2]), int(face[3]));
              }
            }
      
              rgbDetectedFaceImg.updatePixels();
              console.log("Current color channel is: " + currRGBChannel);

        }
    }

function captureFilterFaceDetection(currFilterChannel)  {

    console.log("This is the current color channel: " + currFilterChannel);
    switch(currFilterChannel){
  
        case 'grey':
          //capture a still image from the video feed
          detectedFaceImg = createImage(width, height);
          detectedFaceImg.copy(video, 0, 0, video.width, video.height, 0, 0, width, height);
          videoLoaded = true;
    
          //detect the faces in the captured image
          faces = detector.detect(detectedFaceImg.canvas);
    
          //apply face processing to the captured image
          detectedFaceImg.loadPixels();
          for(var i=0; i<faces.length; i++){
    
            var face = faces[i];
    
            if(face[4] > 4){
    
              processGrayscalePixels(int(face[0]), int(face[1]), int(face[2]), int(face[3]));
            }
          }
    
          detectedFaceImg.updatePixels();
          console.log("Current color channel is: " + currFilterChannel);
          break;
        case 'blur':
          //capture a still image from the video feed
          detectedFaceImg = createImage(width, height);
          detectedFaceImg.copy(video, 0, 0, video.width, video.height, 0, 0, width, height);
          videoLoaded = true;
      
          //detect the faces in the captured image
          faces = detector.detect(detectedFaceImg.canvas);
      
          //apply face processing to the captured image
          detectedFaceImg.loadPixels();
          for(var i=0; i<faces.length; i++){
      
            var face = faces[i];
      
            if(face[4] > 4){
      
              processBlurPixels(int(face[0]), int(face[1]), int(face[2]), int(face[3]));
            }
          }
      
          detectedFaceImg.updatePixels();
          console.log("Current color channel is: " + currFilterChannel);
          break;
        case 'CMYK':
            //capture a still image from the video feed
            detectedFaceImg = createImage(width, height);
            detectedFaceImg.copy(video, 0, 0, video.width, video.height, 0, 0, width, height);
            videoLoaded = true;
        
            //detect the faces in the captured image
            faces = detector.detect(detectedFaceImg.canvas);
        
            //apply face processing to the captured image
            detectedFaceImg.loadPixels();
            for(var i=0; i<faces.length; i++){
        
              var face = faces[i];
        
              if(face[4] > 4){
        
                processCMYKPixels(int(face[0]), int(face[1]), int(face[2]), int(face[3]));
              }
            }
        
            detectedFaceImg.updatePixels();
            console.log("Current color channel is: " + currFilterChannel);
            break;
        case 'pixelated':
            //capture a still image from the video feed
            detectedFaceImg = createImage(width, height);
            detectedFaceImg.copy(video, 0, 0, video.width, video.height, 0, 0, width, height);
            videoLoaded = true;
            
            //detect the faces in the captured image
            faces = detector.detect(detectedFaceImg.canvas);
            
            //apply face processing to the captured image
            detectedFaceImg.loadPixels();
            for(var i=0; i<faces.length; i++){
            
                var face = faces[i];
            
                if(face[4] > 4){
            
                processPixelatedPixels(int(face[0]), int(face[1]), int(face[2]), int(face[3]));
                }
            }
            
            detectedFaceImg.updatePixels();
            console.log("Current color channel is: " + currFilterChannel);  
      default:
        //capture a still image from the video feed
        detectedFaceImg = createImage(width, height);
        detectedFaceImg.copy(video, 0, 0, video.width, video.height, 0, 0, width, height);
        videoLoaded = true;
  
        //detect the faces in the captured image
        faces = detector.detect(detectedFaceImg.canvas);
  
        //apply face processing to the captured image
        detectedFaceImg.loadPixels();
        for(var i=0; i<faces.length; i++){
  
          var face = faces[i];
  
          if(face[4] > 4){
  
            processPixelatedPixels(int(face[0]), int(face[1]), int(face[2]), int(face[3]));
          }
        }
  
          detectedFaceImg.updatePixels();
          console.log("Current color channel is: " + currFilterChannel);
  }
  }
  
  function processRedPixels(startX,startY,dWidth,dHeight){
  
    for(var y=startY;y<startY+dHeight;y++){
        for(var x=startX;x<startX+dWidth;x++){
  
            var pixelIndex = ((rgbDetectedFaceImg.width * y) + x)*4;
            var pixelRed = rgbDetectedFaceImg.pixels[pixelIndex + 0];
            var pixelGreen = rgbDetectedFaceImg.pixels[pixelIndex + 1];
            var pixelBlue = rgbDetectedFaceImg.pixels[pixelIndex + 2];
  
            rgbDetectedFaceImg.pixels[pixelIndex+0] = pixelRed;
            rgbDetectedFaceImg.pixels[pixelIndex+1] = 0;
            rgbDetectedFaceImg.pixels[pixelIndex+2] = 0;
            rgbDetectedFaceImg.pixels[pixelIndex+3] = 255;
        }
    }
  }
  
  function processGreenPixels(startX,startY,dWidth,dHeight){
  
    for(var y=startY;y<startY+dHeight;y++){
        for(var x=startX;x<startX+dWidth;x++){
  
            var pixelIndex = ((rgbDetectedFaceImg.width * y) + x)*4;
            var pixelRed = rgbDetectedFaceImg.pixels[pixelIndex + 0];
            var pixelGreen = rgbDetectedFaceImg.pixels[pixelIndex + 1];
            var pixelBlue = rgbDetectedFaceImg.pixels[pixelIndex + 2];
  
            rgbDetectedFaceImg.pixels[pixelIndex+0] = 0;
            rgbDetectedFaceImg.pixels[pixelIndex+1] = pixelGreen;
            rgbDetectedFaceImg.pixels[pixelIndex+2] = 0;
            rgbDetectedFaceImg.pixels[pixelIndex+3] = 255;
        }
    }
  }
  
  function processBluePixels(startX,startY,dWidth,dHeight){
  
    for(var y=startY;y<startY+dHeight;y++){
        for(var x=startX;x<startX+dWidth;x++){
  
            var pixelIndex = ((rgbDetectedFaceImg.width * y) + x)*4;
            var pixelRed = rgbDetectedFaceImg.pixels[pixelIndex + 0];
            var pixelGreen = rgbDetectedFaceImg.pixels[pixelIndex + 1];
            var pixelBlue = rgbDetectedFaceImg.pixels[pixelIndex + 2];
  
            rgbDetectedFaceImg.pixels[pixelIndex+0] = 0;
            rgbDetectedFaceImg.pixels[pixelIndex+1] = 0;
            rgbDetectedFaceImg.pixels[pixelIndex+2] = pixelBlue;
            rgbDetectedFaceImg.pixels[pixelIndex+3] = 255;
        }
    }
  }
  
  function processGrayscalePixels(startX,startY,dWidth,dHeight){
  
    for(var y=startY;y<startY+dHeight;y++){
        for(var x=startX;x<startX+dWidth;x++){
  
            var pixelIndex = ((detectedFaceImg.width * y) + x)*4;
            var pixelRed = detectedFaceImg.pixels[pixelIndex + 0];
            var pixelGreen = detectedFaceImg.pixels[pixelIndex + 1];
            var pixelBlue = detectedFaceImg.pixels[pixelIndex + 2];
            var pixelAlpha = detectedFaceImg.pixels[pixelIndex + 3];
            var ave = (pixelRed + pixelGreen + pixelBlue) / 3;
  
            detectedFaceImg.pixels[pixelIndex+0] = ave;
            detectedFaceImg.pixels[pixelIndex+1] = ave;
            detectedFaceImg.pixels[pixelIndex+2] = ave;
        }
    }
  }

  function processCMYKPixels(startX,startY,dWidth,dHeight){
  
    for(var y=startY;y<startY+dHeight;y++){
        for(var x=startX;x<startX+dWidth;x++){
  
            var pixelIndex = ((detectedFaceImg.width * y) + x)*4;
            var pixelRed = detectedFaceImg.pixels[pixelIndex + 0];
            var pixelGreen = detectedFaceImg.pixels[pixelIndex + 1];
            var pixelBlue = detectedFaceImg.pixels[pixelIndex + 2];

            var cmyk = rgbToCMYK(pixelRed, pixelGreen, pixelBlue);
  
            detectedFaceImg.pixels[pixelIndex+0] = cmyk[0] * 255;
            detectedFaceImg.pixels[pixelIndex+1] = cmyk[1] * 255;
            detectedFaceImg.pixels[pixelIndex+2] = cmyk[2] * 255;
            detectedFaceImg.pixels[pixelIndex+3] = cmyk[3] * 255;
        }
    }
  }

  function processPixelatedPixels(startX,startY,dWidth,dHeight){
  
    for(var y=startY;y<startY+dHeight;y++){
        for(var x=startX;x<startX+dWidth;x++){

            var sumRed = 0;
            var sumGreen = 0;
            var sumBlue = 0;
            
            //get the sum of RGB of that block
            for(var i=0;i<pixelatedSize;i++){
                for(var j=0;j<pixelatedSize;j++){

                    var pixelIndex = ((detectedFaceImg.width * (y+j)) + (x+i))*4;
                    var pixelRed = detectedFaceImg.pixels[pixelIndex + 0];
                    var pixelGreen = detectedFaceImg.pixels[pixelIndex + 1];
                    var pixelBlue = detectedFaceImg.pixels[pixelIndex + 2];
                    sumRed+=pixelRed;
                    sumGreen+=pixelGreen;
                    sumBlue+=pixelBlue;
                }
            }
            //calcualte the ave of RGB of that block
            var aveRed = sumRed/(pixelatedSize*pixelatedSize);
            var aveGreen = sumGreen/(pixelatedSize*pixelatedSize);
            var aveBlue = sumBlue/(pixelatedSize*pixelatedSize);
            
            //paint the block with the ave RGB value
            for(var i=0;i<pixelatedSize;i++){
                for(var j=0;j<pixelatedSize;j++){
                    var pixelIndex = ((detectedFaceImg.width * (y+j)) + (x+i))*4;
                    detectedFaceImg.pixels[pixelIndex + 0] = aveRed;
                    detectedFaceImg.pixels[pixelIndex + 1] = aveGreen;
                    detectedFaceImg.pixels[pixelIndex + 2] = aveBlue;
                }
            }
        }
    }
  }
  
  function processBlurPixels(startX,startY,dWidth,dHeight){
  
    var matrix = getSimpleBlurKernel(50);
  
    for(var y=startY;y<startY+dHeight;y++){
        for(var x=startX;x<startX+dWidth;x++){
  
            var pixelIndex = ((detectedFaceImg.width * y) + x)*4;
            var pixelRed = detectedFaceImg.pixels[pixelIndex + 0];
            var pixelGreen = detectedFaceImg.pixels[pixelIndex + 1];
            var pixelBlue = detectedFaceImg.pixels[pixelIndex + 2];
            var pixelAlpha = detectedFaceImg.pixels[pixelIndex + 3];
            
            var c = convolution(x,y,matrix,detectedFaceImg);
  
            detectedFaceImg.pixels[pixelIndex+0] = c[0];
            detectedFaceImg.pixels[pixelIndex+1] = c[0];
            detectedFaceImg.pixels[pixelIndex+2] = c[0];
            detectedFaceImg.pixels[pixelIndex+3] = pixelAlpha;
        }
    }
  }
  
  function getGaussianKernel(size, sigma) {
    let kernel = [];
    let sum = 0;
  
    for (let i = 0; i < size; i++) {
      kernel[i] = [];
      for (let j = 0; j < size; j++) {
        let x = i - Math.floor(size / 2);
        let y = j - Math.floor(size / 2);
        kernel[i][j] = Math.exp(-(x * x + y * y) / (2 * sigma * sigma)) / (2 * Math.PI * sigma * sigma);
        sum += kernel[i][j];
      }
    }
  
    // Normalize the kernel
    for (let i = 0; i < size; i++) {
      for (let j = 0; j < size; j++) {
        kernel[i][j] /= sum;
      }
    }
  
    return kernel;
  }
  
  //for simple averaging or blurring operation.
  function getSimpleBlurKernel(size){
      var m = [];
      for(var i=0;i<size;i++){
          var n = [];
          for(var j=0;j<size;j++){
              n.push(1/(size*size));
          }
          m.push(n);
      }
      return m;
  }
  
  function convolution(x, y, matrix, img) {
      var matrixSize = matrix.length;
      var totalRed = 0.0;
      var totalGreen = 0.0;
      var totalBlue = 0.0;
      var offset = floor(matrixSize / 2);
  
      // convolution matrix loop
      for (var i = 0; i < matrixSize; i++) {
          for (var j = 0; j < matrixSize; j++) {
              // Get pixel loc within convolution matrix
              var xloc = x + i - offset;
              var yloc = y + j - offset;
              var index = (xloc + img.width * yloc) * 4;
              // ensure we don't address a pixel that doesn't exist
              index = constrain(index, 0, img.pixels.length - 1);
  
              // multiply all values with the mask and sum up
              totalRed += img.pixels[index + 0] * matrix[i][j];
              totalGreen += img.pixels[index + 1] * matrix[i][j];
              totalBlue += img.pixels[index + 2] * matrix[i][j];
          }
      }
      // return the new color as an array
      return [totalRed, totalGreen, totalBlue];
  }