let product = []


function upload(event) { 
    // alert("Product uploaded successfully!");
    event.preventDefault()

    const name = document.getElementById('student_name').value
    const dpt = document.getElementById ('Department').value
    const Description = document.getElementById('Level_and_Semester').value
    const out = document.getElementById('Outstanding_Course').value
    const registered = document.getElementById('Course_to_be_Registered').value

    // console.log(product_name, price, Description);
    const productDetails = {name, dpt, Description, out, registered}
    product.push(productDetails)
    //console.log(product);

    for (let i = 0; i < product.length; i++) {
        document.getElementById('product_display').innerHTML += `
        <tr>
        <td>${product[i].name}</td>
        <td>${product[i].dpt}</td>
        <td>${product[i].Description}</td>
        <td>${product[i].out}</td>
        <td>${product[i].registered}</td>

        </tr>`
    }
    product = []
    
    localStorage.setItem('product', JSON.stringify(productDetails))
    
    
    
}

