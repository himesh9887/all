import React from 'react'
import { useState, useEffect } from 'react';

const Contact = () => {
    const [data, setData] = useState([]);
    const [selectedId, setSelectedId] = useState(null);

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [city, setCity] = useState('');
    const [state, setState] = useState('');
    const [company, setCompany] = useState('');

    const [useCase, setUseCase] = useState('add');


    const autoFill = async (id) => {
        try {
            const response = await fetch(`http://localhost:3001/apis/get/${id}`);
            const result = await response.json();
            console.log(result);

            const emp = result.data;   // 👈 important

            // switch form to update mode
            setUseCase('update');
            setSelectedId(id);

            // directly fill inputs
            setName(emp.name || '');
            setEmail(emp.email || '');
            setCity(emp.address?.city || '');
            setState(emp.address?.state || '');
            setZip(emp.address?.zip || '');
            setCompany(emp.company || '');

        } catch (error) {
            console.log("Error: ", error.message);
        }
    };


    const addData = async () => {
        try {
            const myHeaders = new Headers();
            myHeaders.append("Content-Type", "application/json");

            const raw = JSON.stringify({
                "name": name,
                "email": email,
                "address": {
                    "city": city,
                    "state": state
                },
                "company": company
            });

            const requestOptions = {
                method: "POST",
                headers: myHeaders,
                body: raw,
                redirect: "follow"
            };

            const response = await fetch("http://localhost:5000/api/add", requestOptions)
            await response.json()
        } catch (error) {
 console.log("Error: ", error.message);
        }
    }


    const getData = async () => {
        try {
            const requestOptions = {
                method: "GET",
                redirect: "follow"
            };

            const response = await fetch("http://localhost:5000/api/get", requestOptions)
            const result = await response.json()

            setData(result.data)
        } catch (error) {

            console.log("Error: ", error.message);
        }
    }


    const updateData = async () => {
        try {
            const myHeaders = new Headers();
            myHeaders.append("Content-Type", "application/json");

            const raw = JSON.stringify({
                "name": "Mayant khanna",
                "email": "mk.khanna@gmail.com",
                "address": {
                    "city": "Alwar",
                    "state": "Raj."
                },
                "company": "mill"
            });

            const requestOptions = {
                method: "PUT",
                headers: myHeaders,
                body: raw,
                redirect: "follow"
            };

            const response = await fetch("http://localhost:5000/api/update/6994019ac781fd17b230fdb5", requestOptions)
            const result = await response.json()
                .catch((error) => console.error(error));
        } catch (error) {
            log("Error: ", error.message);

        }
    }


    const deleteData = async () => {
        try {
            const myHeaders = new Headers();
            myHeaders.append("Content-Type", "application/json");

            const raw = JSON.stringify({
                "name": "Mayant khanna",
                "email": "mk.khanna@gmail.com",
                "address": {
                    "city": "Alwar",
                    "state": "Raj."
                },
                "company": "mill"
            });

            const requestOptions = {
                method: "DELETE",
                headers: myHeaders,
                body: raw,
                redirect: "follow"
            };

            const response = await fetch("http://localhost:5000/api/delete/6994019ac781fd17b230fdb5", requestOptions)
            const result = await response.json()
                .catch((error) => console.error(error));
        } catch (error) {
            log("Error: ", error.message);

        }
    }

    useEffect(() => {
        getData()
    }, [])

    return (
        <>

            <section className='bg-gray-900 text-white px-10 pb-2 min-h-screen'>
                <form className="max-w-md mx-auto p-10">
                    <div className="relative z-0 w-full mb-5 group">
                        <input type="text" name="floating_name" id="floating_name" className="block py-2.5 px-0 w-full text-lg text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer" placeholder=' ' value={name} onChange={(e) => setName(e.target.value)} required />
                        <label htmlFor="floating_name" className="absolute text-lg text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">Full Name</label>
                    </div>

                    <div className="relative z-0 w-full mb-5 group">
                        <input type="email" name="floating_email" id="floating_email" className="block py-2.5 px-0 w-full text-lg text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer" placeholder=' ' value={email} onChange={(e) => setEmail(e.target.value)} required />
                        <label htmlFor="floating_email" className="absolute text-lg text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">Email Address</label>
                    </div>

                    <div className="relative z-0 w-full mb-5 group">
                        <input type="text" name="floating_state" id="floating_state" className="block py-2.5 px-0 w-full text-lg text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer" placeholder=' ' value={state} onChange={(e) => setState(e.target.value)} required />
                        <label htmlFor="floating_state" className="absolute text-lg text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">State</label>
                    </div>

                    <div className="relative z-0 w-full mb-5 group">
                        <input type="text" name="floating_city" id="floating_city" className="block py-2.5 px-0 w-full text-lg text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer" placeholder=' ' value={city} onChange={(e) => setCity(e.target.value)} required />
                        <label htmlFor="floating_city" className="absolute text-lg text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">City</label>
                    </div>

                    <div className="relative z-0 w-full mb-5 group">
                        <input type="text" name="floating_company" id="floating_company" className="block py-2.5 px-0 w-full text-lg text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer" placeholder=' ' value={company} onChange={(e) => setCompany(e.target.value)} required />
                        <label htmlFor="floating_company" className="absolute text-lg text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">Company</label>
                    </div>

                    <button
                        type="button"
                        className="text-white bg-[#1c6de6] px-4 py-2.5 rounded-md"
                        onClick={useCase === 'add' ? addData : () => updateData(selectedId)}
                    >
                        {useCase === 'add' ? 'Add Data' : 'Update Data'}
                    </button>
                    {useCase === 'update' && (
                        <button
                            type="button"
                            className="ml-3 bg-gray-500 px-4 py-2 rounded-md"
                            onClick={() => {
                                setUseCase('add');
                                setSelectedId(null);
                                setName('');
                                setEmail('');
                                setCity('');
                                setState('');
                                setCompany('');
                            }}
                        >
                            Cancel
                        </button>
                    )}
                </form>
                <hr />


                <div className='grid grid-cols-4 gap-10 my-10'>
                    {
                        data.map((item) => (
                            <div key={item._id} className="bg-neutral-primary-soft block max-w-sm p-6 border-2 rounded-md shadow-xs">
                                <div className='flex justify-between items-center'>
                                    <h5 className="mb-3 text-2xl font-semibold tracking-tight text-heading leading-8">Name: {item.name}</h5>

                                </div>
                                <p className="text-body mb-3">
                                    <a href="#" className="inline-flex font-medium items-center text-fg-brand hover:underline">
                                        {item.email}
                                    </a>
                                </p>
                                <p className="text-body mb-3">Address:</p>
                                <p className="text-body mb-3">City: {item.address.city}, {item.address.state}</p>
                                <p className="text-body mb-3">Company: {item.company}</p>

                                <div className='flex justify-between items-center'>
                                    <button type='button' className='bg-[#a82bf0] px-4 py-2 rounded-md text-white' onClick={() => autoFill(item._id)}>Update</button>

                                    <button type='button' className='bg-[#ec1869] px-4 py-2 rounded-md text-white' onClick={() => deleteData(item._id)}>Delete</button>
                                </div>
                            </div>
                        ))
                    }
                </div>

            </section>

        </>
    )
}

export default Contact