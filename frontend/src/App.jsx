import React,{useState,useEffect} from 'react'
import axios from 'axios';

export default function App() {
  let [posts,setPosts] = useState([]);

  useEffect(()=>{
    async function getData()
    {
      let res = await axios.get("http://localhost:5000/api/post/list");
      console.log(res.data.posts);
      setPosts(res.data.posts);


    }

    getData();
  },[])

  async function handleSubmit(e)
  {
    e.preventDefault();

    let data = new FormData(e.target);
    
    let Res = await axios.post("http://localhost:5000/api/post/create",data,{
      headers: {
        "Content-Type": "multipart/form-data"
      }
    });

    console.log(Res.data);
  }


  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <center>
        <div 
          id="FormSection" 
          className="bg-white shadow-lg rounded-xl w-full max-w-lg p-6 mb-10"
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            
            <input 
              type="text"
              name="title"
              placeholder="Title"
              className="w-full p-2 border border-gray-300 rounded-md focus:ring focus:ring-blue-300"
            />

            <input 
              type="text"
              name="description"
              placeholder="Description"
              className="w-full p-2 border border-gray-300 rounded-md focus:ring focus:ring-blue-300"
            />

            <input 
              type="file"
              name="image"
              className="w-full border border-gray-300 rounded-md p-2 bg-white"
            />

            <button
              className="w-full bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700 transition"
            >
              Submit
            </button>
          </form>
        </div>

        <hr className="border-gray-400 w-full max-w-2xl mb-6" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
          {
            posts.map((p)=>(
              <div 
                key={p._id} 
                className="bg-white rounded-xl shadow-md p-4"
              >
                <h1 className="text-xl font-semibold">{p.title}</h1>
                <p className="text-gray-700 mb-3">{p.description}</p>
                <img 
                  src={"http://localhost:5000" + p.image} 
                  alt="" 
                  className="w-full rounded-md"
                />
              </div>
            ))
          }
        </div>

      </center>
    </div>
  )
}
