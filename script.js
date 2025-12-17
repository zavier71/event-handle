document.getElementById('myButton').addEventListener('mouseover', function() { //Research the mouseover event and replace it within the .addEventListener method
    image = document.createElement('img');
    image.src = 'https://www.hiddengeniusproject.org/wp-content/uploads/2023/01/2023-Website-HGPAssets_SecondaryLogo_Yellow.png'; //change the image to something else 
    document.body.appendChild(image);
});