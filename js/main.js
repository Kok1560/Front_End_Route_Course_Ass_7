var fullNameInput = document.getElementById("fullName");
var phoneNumberInput = document.getElementById("phoneNumber");
var emailAddressInput = document.getElementById("emailAddress");
var addressInput = document.getElementById("address");
var groupInput = document.getElementById("group");
var notesInput = document.getElementById("notes");
var isFavoriteInput = document.getElementById("isFavorite");
var isEmergencyInput = document.getElementById("isEmergency");
var searchInput = document.getElementById("searchInput")
var currentIndex;
const modalElement = document.getElementById('addContactModal');
const modalInstance = bootstrap.Modal.getOrCreateInstance(modalElement);
var storedPersons = localStorage.getItem("persons");
var persons = storedPersons ? JSON.parse(storedPersons) : [];

display()

function storeData() {
    for (var i = 0; i < persons.length; i++) {
        if (persons[i].phoneNumber == phoneNumberInput.value) {
            Swal.fire({
                title: 'Duplicate Phone Number',
                text: 'A contact with this phone number already exists: ' + persons[i].fullName,
                icon: 'error',
                confirmButtonText: 'OK'
            })
            return null
        }
    }
    if (validationName() && validationPhone() && validationEmail()) {
        person = {
            fullName: fullNameInput.value,
            phoneNumber: phoneNumberInput.value,
            emailAddress: emailAddressInput.value,
            address: addressInput.value,
            group: groupInput.value,
            notes: notesInput.value,
            favourite: isFavoriteInput.checked,
            emergency: isEmergencyInput.checked,
        };

        persons.push(person);
        localStorage.setItem("persons", JSON.stringify(persons))
        clear();
        display();
        modalInstance.hide();
        Swal.fire({
            title: "Added",
            text: "Contact has been added successfully.",
            icon: "success",
            draggable: true
        });
    }
    else {
        if (!validationName()) {
            Swal.fire({
                title: 'Invalid Name',
                text: 'Name should contain only letters and spaces (2-50 characters)',
                icon: 'error',
                confirmButtonText: 'OK'
            })
        } else if (!validationPhone()) {
            Swal.fire({
                title: 'Invalid Phone',
                text: 'Please enter a valid Egyptian phone number (e.g., 01012345678 or +201012345678)',
                icon: 'error',
                confirmButtonText: 'OK'
            })
        } else {
            Swal.fire({
                title: 'Invalid Email',
                text: 'Please enter a valid email address',
                icon: 'error',
                confirmButtonText: 'OK'
            })
        }
    }

}


function clear() {
    fullNameInput.value = ""
    phoneNumberInput.value = ""
    emailAddressInput.value = ""
    addressInput.value = ""
    groupInput.value = ""
    notesInput.value = ""
    isFavoriteInput.checked = false
    isEmergencyInput.checked = false
}

function display() {
    var main_cartona = ``;
    var fav_cartona = ``;
    var emerg_cartona = ``;
    var imgCover;
    var fav_count = 0;
    var emerg_count = 0;

    if (persons.length == 0) {
        main_cartona += `<p class="alert alert-danger text-center">No contacts found</p>`
    } else {

        for (var i = 0; i < persons.length; i++) {
            imgCover = "";
            splitName = persons[i].fullName.split(" ")
            imgCover += splitName[0][0];
            if (splitName.length > 1) {
                imgCover += splitName[(splitName.length) - 1][0];
            }

            if (persons[i].fullName.toLowerCase().includes(searchInput.value.toLowerCase()) || persons[i].phoneNumber.toLowerCase().includes(searchInput.value.toLowerCase()) || persons[i].emailAddress.toLowerCase().includes(searchInput.value.toLowerCase())) {
                main_cartona += `<div class="col-md-6">
    
                                        <div  class="contact-card">
                                            <div class="contact-header">
                                                <div class="contact-avatar bg-danger ${persons[i].emergency ? 'emergency' : ''} ${persons[i].favourite ? 'favorite' : ''}">
                                                    ${imgCover.toUpperCase()}
                                                </div>
                                                <div class="contact-info">
                                                    <h4>${persons[i].fullName}</h4>
                                                </div>
                                            </div>
                                            <div class="contact-details">
                                                <div class="contact-detail phone">
                                                    <i class="fas fa-phone"></i>
                                                    <span>${persons[i].phoneNumber}</span>
                                                </div>
                                                <div class="contact-detail email">
                                                    <i class="fas fa-envelope"></i>
                                                    <span>${persons[i].emailAddress}</span>
                                                </div>
                                                <div class="contact-detail address">
                                                    <i class="fas fa-map-marker-alt"></i>
                                                    <span>${persons[i].address}</span>
                                                </div>
                                            </div>
                                            <div class="contact-tags">
                                            <span class="tag ${persons[i].group.toLowerCase()}">${persons[i].group.charAt(0).toUpperCase() + persons[i].group.slice(1)}</span>
                                            ${persons[i].emergency ? '<span class="tag emergency">emergency</span>' : ''}   
                                            </div>
                                            <div class="contact-actions">
                                                <a href="tel:${persons[i].phoneNumber}" class="contact-action call" title="Call">
                                                    <i class="fas fa-phone"></i>
                                                </a>
                                                <a href="mailto:${persons[i].emailAddress}" class="contact-action email" title="Email">
                                                    <i class="fas fa-envelope"></i>
                                                </a>
                                                <button onclick="addRemoveFavourite(${i})" class="contact-action favorite ${persons[i].favourite ? 'active' : ''}" title="Favorite">
                                                    <i class="${persons[i].favourite ? 'fas' : 'far'} fa-star"></i>
                                                </button>
                                                <button onclick="addRemoveEmergency(${i})" class="contact-action emergency ${persons[i].emergency ? 'active' : ''}" title="Emergency">
                                                    <i class="${persons[i].emergency ? 'fas' : 'far'} fa-heart"></i>
                                                </button>
                                                <button onclick=showData(${i}) class="contact-action" title="Edit" data-bs-target="#addContactModal" data-bs-toggle="modal">
                                                    <i class="fas fa-edit"></i>
                                                </button>
                                                <button onclick="deleteContact(${i})" class="contact-action delete" title="Delete">
                                                    <i class="fas fa-trash"></i>
                                                </button>
                                            </div>
                                        </div>
    
    
    
                                    </div>`;
            }

            if (persons[i].favourite) {
                fav_count++;
                fav_cartona += `<div class="sidebar-contact-card">
                                <div class="sidebar-contact-avatar" style="background: #3b82f6">
                                    ${imgCover}
                                </div>
                                <div class="sidebar-contact-info">
                                    <h5>${persons[i].fullName}</h5>
                                    <p>${persons[i].phoneNumber}</p>
                                </div>
                                <a href="tel:${persons[i].phoneNumber}" class="sidebar-call-btn favorites-call">
                                    <i class="fas fa-phone"></i>
                                </a>
                            </div>`;
            }

            if (persons[i].emergency) {
                emerg_count++;
                emerg_cartona += `<div class="sidebar-contact-card">
                                <div class="sidebar-contact-avatar" style="background: #3b82f6">
                                    ${imgCover}
                                </div>
                                <div class="sidebar-contact-info">
                                    <h5>${persons[i].fullName}</h5>
                                    <p>${persons[i].phoneNumber}</p>
                                </div>
                                <a href="tel:${persons[i].phoneNumber}" class="sidebar-call-btn favorites-call">
                                    <i class="fas fa-phone"></i>
                                </a>
                            </div>`;
            }


        }


    }

    document.getElementById("rowData").innerHTML = main_cartona;
    document.getElementById("favoritesList").innerHTML = fav_cartona;
    document.getElementById("emergencyList").innerHTML = emerg_cartona;

    document.getElementById("contactsCount").innerHTML = persons.length;
    document.getElementById("totalContacts").innerHTML = persons.length;
    document.getElementById("favoritesCount").innerHTML = fav_count;
    document.getElementById("emergencyCount").innerHTML = emerg_count;
}

function addRemoveFavourite(index) {
    if (persons[index].favourite) {
        persons[index].favourite = false;
    } else {
        persons[index].favourite = true;
    }
    localStorage.setItem("persons", JSON.stringify(persons))

    display()
}

function addRemoveEmergency(index) {
    if (persons[index].emergency) {
        persons[index].emergency = false;
    } else {
        persons[index].emergency = true;
    }
    localStorage.setItem("persons", JSON.stringify(persons))
    display()
}

function showData(index) {
    currentIndex = index;
    fullNameInput.value = persons[index].fullName
    phoneNumberInput.value = persons[index].phoneNumber
    emailAddressInput.value = persons[index].emailAddress
    addressInput.value = persons[index].address
    groupInput.value = persons[index].group
    notesInput.value = persons[index].notes
    isFavoriteInput.checked = persons[index].favourite
    isEmergencyInput.checked = persons[index].emergency
    document.getElementById("saveContactBtn").classList.add("d-none")
    document.getElementById("updateContactBtn").classList.remove("d-none")
}


function update() {
    if (validationName() && validationPhone() && validationEmail()) {
        person = {
            fullName: fullNameInput.value,
            phoneNumber: phoneNumberInput.value,
            emailAddress: emailAddressInput.value,
            address: addressInput.value,
            group: groupInput.value,
            notes: notesInput.value,
            favourite: isFavoriteInput.checked,
            emergency: isEmergencyInput.checked,
        };

        persons.splice(currentIndex, 1, person);
        clear();
        display();
        modalInstance.hide();
        Swal.fire({
            title: "Updated!",
            text: "Contact has been updated successfully.",
            icon: "success",
            draggable: true
        });
        localStorage.setItem("persons", JSON.stringify(persons))

    } else {
        if (!validationName()) {
            Swal.fire({
                title: 'Invalid Name',
                text: 'Name should contain only letters and spaces (2-50 characters)',
                icon: 'error',
                confirmButtonText: 'OK'
            })
        } else if (!validationPhone()) {
            Swal.fire({
                title: 'Invalid Phone',
                text: 'Please enter a valid Egyptian phone number (e.g., 01012345678 or +201012345678)',
                icon: 'error',
                confirmButtonText: 'OK'
            })
        } else {
            Swal.fire({
                title: 'Invalid Email',
                text: 'Please enter a valid email address',
                icon: 'error',
                confirmButtonText: 'OK'
            })
        }
    }
}

function showAddBtn() {
    document.getElementById("saveContactBtn").classList.remove("d-none")
    document.getElementById("updateContactBtn").classList.add("d-none")
}

function deleteContact(index) {
    Swal.fire({
        title: "Delete Contact?",
        text: "Are you sure you want to delete " + persons[index].fullName + "? This action cannot be undone.",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#C62222",
        cancelButtonColor: "#6B7280",
        confirmButtonText: "Yes, delete it!"
    }).then((result) => {
        if (result.isConfirmed) {
            persons.splice(index, 1)
            display()
            Swal.fire({
                title: "Deleted!",
                text: "Your file has been deleted.",
                icon: "success"
            });
            localStorage.setItem("persons", JSON.stringify(persons))

        }

    });

}

function validationName() {
    var regex = /^[a-zA-Z\s]{2,50}$/;
    if (!regex.test(fullNameInput.value)) {
        document.getElementById("fullName").classList.add("is-invalid")
        document.getElementById("msgName").classList.remove("d-none")
        return false
    } else {
        document.getElementById("fullName").classList.remove("is-invalid")
        document.getElementById("fullName").classList.remove("is-valid")
        document.getElementById("msgName").classList.add("d-none")
        return true
    }
}


function validationPhone() {
    var regex = /^(?:\+20|0020|0)1[0125][0-9]{8}$/;
    if (!regex.test(phoneNumber.value)) {
        document.getElementById("phoneNumber").classList.add("is-invalid")
        document.getElementById("msgPhone").classList.remove("d-none")
        return false
    } else {
        document.getElementById("phoneNumber").classList.remove("is-invalid")
        document.getElementById("phoneNumber").classList.remove("is-valid")
        document.getElementById("msgPhone").classList.add("d-none")
        return true
    }
}

function validationEmail() {
    var regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!regex.test(emailAddress.value)) {
        document.getElementById("emailAddress").classList.add("is-invalid")
        document.getElementById("msgEmail").classList.remove("d-none")
        return false
    } else {
        document.getElementById("emailAddress").classList.remove("is-invalid")
        document.getElementById("emailAddress").classList.remove("is-valid")
        document.getElementById("msgEmail").classList.add("d-none")
        return true
    }
}