document.querySelector("#closeModal").addEventListener("click", ()=> { document.querySelector("#authorModal").close();} )

       let authorLinks = document.querySelectorAll(".authorNames");
       for (let i of authorLinks) {
         i.addEventListener("click", displayAuthorInfo );
       }

       async function displayAuthorInfo(){
         let authorId = this.getAttribute("authorId");
         //alert("displaying author info..." + authorId);
         let url = "/api/author/"+authorId;
         let response = await fetch(url);
         let data = await response.json();
         //console.log(data[0].firstName);
         document.querySelector("#authorName").textContent = data[0].firstName + " " + data[0].lastName;
         document.querySelector("#authorPicture").src = data[0].portrait;
         document.querySelector("#biography").textContent = "Biography: "+ data[0].biography;
         document.querySelector("#profession").textContent = "Profession: " + data[0].profession;
         document.querySelector("#country").textContent = "Country: " + data[0].country;
         document.querySelector("#sex").textContent = "Sex: " + data[0].sex;
         document.querySelector("#birth").textContent = "Birth: " + data[0].dob;
         document.querySelector("#death").textContent = "Death: " + data[0].dod;

         //enable the modal
         document.querySelector("#authorModal").showModal();
      }