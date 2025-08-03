// Defining the async function to fect user data

async function fetchUserData() {
    //API URL
    const apiUrl = 'https://jsonplaceholder.typicode.com/users';

    //datacontainer
    const dataContainer = document.getElementById('api-data');

    try {
        // fetch data from API
        const response = await fetch(apiUrl);

        //conver response to json
        const users = await response.json();

        dataContainer.innerHTML = '';

        // create a list to hold the user names
        const userList = document.createElement('ul');
        users.forEach(user => {
            const li = document.createElement('li');
            li.textContent = user.name;
            userList.appendChild(li);
        });

        // Add list to the container
        dataContainer.appendChild(userList);
    } catch (error) {
        // handle errors
        dataContainer.innerHTML = '';
        dataContainer.textContent = "Failed to load user data.";
    }
}

// run fetchUserData when the script loads
document.addEventListener('DOMContentLoaded', fetchUserData);
