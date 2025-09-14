 let isDefaultColor = true;
    function changeColor() {
        let body = document.body;
        if (isDefaultColor) {
            body.style.backgroundColor = "gray";
            isDefaultColor = false;
        } else {
            body.style.backgroundColor = "#F5E8C7"; 
            isDefaultColor = true;
        }
    }
    let isImage1 = true; 
    function changeImage() {
        let image = document.getElementById("myImage");
        if (isImage1) {
            image.src = "../photo/logo-DKbh7lOl.png";
            isImage1 = false; 
        } else {
            image.src = "../photo/٢٠٢٥٠٨٠٣_٠٣١٩٥٦.jpg";
            isImage1 = true; 
        }
    }
