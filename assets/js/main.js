const data = {
    name: "Nicat",
    surname: "Xəlilzadə",
    age: "19",
    email: "nicatxzadeh14@gmail.com",
    phone: "+994555183400",
    course: "Frontend Development",
    isGraduated: "false"
}


// !================AXİOSDU================!

// ! POST
// async function personPost(data) {
//     try {
//         const res = await axios.post("https://655f2b37879575426b44b8f7.mockapi.io/productss", data);
//         console.log(res.data);

//     } catch (error) {
//         console.log(error);
//     }
// }

// personPost(data)


// --------------------------------------------


// ! GET
// async function personGet() {
//     try {
//         const res = await axios.get("https://655f2b37879575426b44b8f7.mockapi.io/productss");
//         console.log(res.data);
//     } catch (error) {
//         console.log(error);
//     }
// }

// personGet()


// --------------------------------------------


// ! PUT
// async function personPut(id, data) {
//     try {
//         await axios.put(`https://655f2b37879575426b44b8f7.mockapi.io/productss/${id}`, data);
//     } catch (error) {
//         console.log(error);
//     }
// }

// personPut(5, data);


// --------------------------------------------


// ! DELETE
// async function personDelete(id) {
//     try {
//         await axios.delete(`https://655f2b37879575426b44b8f7.mockapi.io/productss/${id}`);
//     } catch (error) {
//         console.log(error);
//     }
// }
// personDelete(4)


// !================FETCH================!


// ! POST
// async function  personFPost() {
//     try {
//         const res = await fetch("https://655f2b37879575426b44b8f7.mockapi.io/productss", {
//             method: "POST",
//             headers: {
//                 "Content-Type": "application/json"
//             },
//             body: JSON.stringify(data)
//         })
//         console.log(res)
//     } catch (error) {
//         console.log(error)
//     }
// };
// personFPost()


// ! GET
// async function personFGet() {
//     try {
//         const res = await fetch("https://655f2b37879575426b44b8f7.mockapi.io/productss");
//         const data = await res.json();
//         console.log(data);
//     } catch (error) {
//         console.log(error);
//     }
// };

// personFGet()


// ! PUT
// async function personFPut(id, data) {
//     try {
//         await fetch(`https://655f2b37879575426b44b8f7.mockapi.io/productss/${id}`, {
//             method: "PUT",
//             headers: {
//                 "Content-Type": "application/json"
//             },
//             body: JSON.stringify(data)
//         })
//     } catch (error) {
//         console.log(error);
//     }
// }

// personFPut(5, data)


// ! DELETE
// async function personFDel(id) {
//     try {
//         await fetch(`https://655f2b37879575426b44b8f7.mockapi.io/productss/${id}`, {
//             method: "DELETE",
//         })
//     } catch (error) {
//         console.log(error);
//     }
// }

// personFDel(11)