import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const BlogList = () => {
  const API = "http://localhost:3005/posts"
  const [blog, setBlog] = useState([])
  const navigate=useNavigate()

  const getData = async () => {
    const res = await axios.get(API)
    setBlog(res.data)
  }

  useEffect(() => {
    getData()
  }, [])

const editBlog =(id)=>{
navigate(`/edit/${id}`)
}


  const deleteBlog = async (id) => {
    if (window.confirm("Are you sure you want to delete this blog?")) {
      await axios.delete(`${API}/${id}`);
      getData();
    }
  };
  return (
    <>
      <div className="container py-4">
        <div className="row">
          {blog.map((item) => (
            <div className="col-md-6 col-lg-4 mb-4" key={item.id}>
              <div className="card h-100 shadow">
                <img
                  src={item.image}
                  className="card-img-top"
                  alt={item.title}
                  style={{ height: "200px", objectFit: "cover" }}
                />


                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{item.title}</h5>
                  <p className="card-text text-muted">
                    {item.body?.substring(0, 100) || "No content"}...
                  </p>

                  <div className="mt-auto d-flex justify-content-between align-items-center">
                    <small className="text-muted">
                      👁 {item.views || 0}
                    </small>
                    <small className="text-muted">
                      👍 {item.reactions?.likes || 0}
                    </small>
                  </div>
                  <div className="mt-3 d-flex justify-content-center gap-5">
                    <button
                      className="btn btn-sm btn-warning px-3 fs-6"
                      onClick={() => editBlog(item.id)}
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-sm btn-danger px-3 fs-6"
                      onClick={() => deleteBlog(item.id)}
                    >
                      Delete
                    </button>
                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default BlogList
