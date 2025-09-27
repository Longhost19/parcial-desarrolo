
function GetDragonBall() {
    const url = "https://dragonball-api.com/api/characters"
    fetch(url)
        .then(res => res.json())
        .then(res => {
            const items = res.items;
            const body = document.getElementById("character-id")
            body.innerHTML = ``;
            items.forEach(element => {
            
                body.innerHTML += `
                
                <tr>
                    <th>
                    <td><span> ${element.name}</span></td>
                    </th>
                </th>
            
                <tr>
                    <td>
                       <img width="50" src="${element.image}"/></td> 
                    </td>
                    <td><span> ${element.description}</span></td>
            
                </tr>
            
            
                
                
                `
            }); 
            
        })
    
}    
















