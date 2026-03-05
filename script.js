let contactList=[];

 document.getElementById('file-upload-input').addEventListener('change', function(event) {
        // You can access the selected file name here, but do not display it to the user.

        const allowedExtensions = ['jpg', 'jpeg', 'png', 'gif'];

        if (event.target.files.length > 0) {
            console.log("File selected: " + event.target.files[0].name);

            const fileName = event.target.files[0].name;

            const fileExtension = fileName.split('.').pop().toLowerCase();


                // Check if the extension is in the allowed list
        if (allowedExtensions.includes(fileExtension)) {
             const contactImage = document.getElementById('editImage');


            const reader = new FileReader();

                    reader.onload = function(e) {
                        contactImage.src = e.target.result;                    
                    };

                    reader.onerror = () => {

                    contactImage.src = "user.png";
                    }
                    
                    reader.readAsDataURL(event.target.files[0]); // Read the file as a Data URL

            closeImageEdit("#uploadModal");
                }
                else{
                    alert("File Type not allowed");
                }
            // Example: enable an upload button here if needed
        } else {
            console.log("No file selected or selection cancelled.");
        }
    });

    document.getElementById('add-upload-input').addEventListener('change', function(event) {
        
        const allowedExtensions = ['jpg', 'jpeg', 'png', 'gif'];

        if (event.target.files.length > 0) {
            console.log("File selected: " + event.target.files[0].name);

            const fileName = event.target.files[0].name;

            const fileExtension = fileName.split('.').pop().toLowerCase();


                // Check if the extension is in the allowed list
            if (allowedExtensions.includes(fileExtension)) {
                const contactNewImage = document.getElementById('contactNewImage');

                const reader = new FileReader();

                    reader.onload = function(e) {
                        contactNewImage.src = e.target.result;                    
                    };

                    reader.onerror = () => {

                    contactNewImage.src = "user.png";
                    }
                    
                    reader.readAsDataURL(event.target.files[0]); // Read the file as a Data URL

                
                    }
                    else{
                        alert("File Type not allowed");
                    }
           
        } else {
            console.log("No file selected or selection cancelled.");
        }
    });

    document.getElementById('searchContact').addEventListener('keyup', function(event) {
        // Get existing contacts from localStorage or initialize empty array
        var contacts = JSON.parse(localStorage.getItem('contacts')) || [];

         const searchTerm = event.target.value.toLowerCase();

        // Add new contact to the contacts array
        if(searchTerm !=''){

            const searchContact = contacts.filter(user=> {
            return user.username.toLowerCase().includes(searchTerm); });

            displaySearchContacts(searchContact);
            
       }
       else {
         // Refresh contact list
        displayContacts();
       }              
       
    });

async function fetchContacts()
{
    try{
        const res = await fetch("https://dummyjson.com/users");
        contacts = await res.json();
        
        //insert each contact into localStorage
        localStorage.setItem('contacts',JSON.stringify(contacts.users));
       

        displayContacts();
    }
    catch(error){
       console.log(error);
    }
}




function addContact() {
    // Get input values
    const contactName = document.getElementById('contactName');
    const contactNumber = document.getElementById('contactNumber');
    const contactEmail = document.getElementById('contactEmail');
    const contactImage = document.getElementById('contactNewImage');

    // Validate inputs
    if (contactName.value.trim() == '' || contactEmail.value.trim() == '' || contactEmail.value.trim() == '') {
        alert('Please enter All values.');
        return;
    }

    // Create new contact object
    var newContact = {
        username: contactName.value,
        phone: contactNumber.value,
        email:contactEmail.value,
        image: contactImage.src
    };

    // Get existing contacts from localStorage or initialize empty array
    var contacts = JSON.parse(localStorage.getItem('contacts')) || [];

    // Add new contact to the contacts array
    contacts.push(newContact);

    // Save updated contacts array to localStorage
    localStorage.setItem('contacts', JSON.stringify(contacts));

    // Clear input fields
    contactName.value = '';
    contactNumber.value = '';
    contactEmail.value = '';
    contactImage.src = 'user.png'

    // Close modal after adding contact
    $('#addNew').modal('hide');

    // Refresh contact list
    displayContacts();
}

// Function to remove a contact
function removeContact() {

      const contactIndex = document.getElementById('contactIndex');

      const index = contactIndex.innerHTML;

      if(confirm('Delete this Contact?'))
      {
            // Get contacts from localStorage
            var contacts = JSON.parse(localStorage.getItem('contacts')) || [];

            // Remove contact at the specified index
            contacts.splice(index, 1);

            // Save updated contacts array to localStorage
            localStorage.setItem('contacts', JSON.stringify(contacts));
            back();

            // Refresh contact list
            displayContacts();
      }
}

// Function to open edit a contact
function openEditContact() {

    const contactIndex = document.getElementById('contactIndex');

    const index = contactIndex.innerHTML;

    const contactName = document.getElementById('edittName');
    const contactNumber = document.getElementById('editNumber');
    const contactEmail = document.getElementById('editEmail');
    const contactImage = document.getElementById('editImage');
    

     // Get contacts from localStorage
    var contacts = JSON.parse(localStorage.getItem('contacts')) || []; 
    contactName.value = contacts[index].username;
    contactEmail.value = contacts[index].email;
    contactNumber.value = contacts[index].phone;
    contactImage.src = contacts[index].image;    
     
}

// Function to edit a contact
function editContact() {

    const contactIndex = document.getElementById('contactIndex');

    const index = contactIndex.innerHTML;

    // Get contacts from localStorage
    var contacts = JSON.parse(localStorage.getItem('contacts')) || [];

    const contactName = document.getElementById('edittName');
    const contactNumber = document.getElementById('editNumber');
    const contactEmail = document.getElementById('editEmail');
    const contactImage = document.getElementById('editImage');

    // Validate inputs
    if (contactName.value.trim() == '' || contactEmail.value.trim() == '' || contactEmail.value.trim() == '') {
        alert('Please enter All values.');
        return;
    }

    
    contacts[index].username = contactName.value ;
    contacts[index].phone = contactNumber.value ;
    contacts[index].email = contactEmail.value ;
    contacts[index].image = contactImage.src ;   

    // Save updated contacts array to localStorage
    localStorage.setItem('contacts', JSON.stringify(contacts));
   
    loadData(index);    

    closeEdit();          
}


function removeProfile()
{
    const contactImage = document.getElementById('editImage');
    contactImage.src = "user.png";
    closeImageEdit("#uploadModal");
}

function discardChanges(){

    if(confirm("Discard Your Changes?"))
    {
        closeEdit();
    }
}

function loadData(index){

    const phonebook = document.getElementById('phonebook-container');
    const phonecontact = document.getElementById('phonecontact-container');
    
    const contactIndex = document.getElementById('contactIndex');
    const contactLable = document.getElementById('contactLable');
    const userNumber = document.getElementById('userNumber');
    const contactImage = document.getElementById('contactImage');

    // Get contacts from localStorage
    var contacts = JSON.parse(localStorage.getItem('contacts')) || []; 
   
    console.log(contacts[index].phone);
    contactLable.innerHTML = contacts[index].username;
    contactIndex.innerHTML = index;
    userNumber.innerText = contacts[index].phone;
    contactImage.src = contacts[index].image;

    phonebook.style.visibility ="hidden";
    phonecontact.style.visibility ="visible"; 

   
}

// function closeImageEdit(){
//     var $myModal = $('#uploadModal');
//     $myModal.modal('hide');
// }

function closeImageEdit(modal){
    var $myModal = $(modal);
    $myModal.modal('hide');
}

function closeEdit(){
    var $myModal = $('#openContact');
    $myModal.modal('hide');
}

function back(){
    const phonebook = document.getElementById('phonebook-container');
    const phonecontact = document.getElementById('phonecontact-container');

    const search = document.getElementById('searchContact');
    search.value ='';
      
    phonebook.style.visibility ="visible";
    phonecontact.style.visibility ="hidden"; 

    displayContacts();

}

function displaySearchContacts(contacts){   
   
    // Get the ul element to display contacts
    var contactList = document.getElementById('listOfContacts');

     // Get contacts from localStorage
    var mainContacts = JSON.parse(localStorage.getItem('contacts')) || [];

    // Clear existing list
    contactList.innerHTML = '';

    // Loop through contacts and create list items
    contacts.forEach(function(contact, index) {

        var mainIndex = mainContacts.findIndex(x=> x.username == contact.username);

        var listItem = document.createElement('li');
        listItem.classList.add('list-group-item', 'row');
        listItem.innerHTML = `
        <div onClick="loadData(${mainIndex})">
            <img src="${contact.image}">
            <span>${contact.username}</span>              
        </div>       
        `;
            
        contactList.appendChild(listItem);
    });
}

// Function to display contacts
function displayContacts() {
    // Get contacts from localStorage
    var contacts = JSON.parse(localStorage.getItem('contacts')) || [];

   
    // Get the ul element to display contacts
    var contactList = document.getElementById('listOfContacts');

    // Clear existing list
    contactList.innerHTML = '';

    // Loop through contacts and create list items
    contacts.forEach(function(contact, index) {
        var listItem = document.createElement('li');
        listItem.classList.add('list-group-item', 'row');
        listItem.innerHTML = `
        <div onClick="loadData(${index})" class="divList">
            <img src="${contact.image}">
            <span>${contact.username}</span>              
        </div>       
        `;
             
        contactList.appendChild(listItem);
    });
}

fetchContacts();