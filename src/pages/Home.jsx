import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'

const Home = () => {
    const API = "http://localhost:3005/posts"
    const [blog, setBlog] = useState([])
    const getData = async () => {
        const res = await axios.get(API)
        setBlog(res.data)
    }

    useEffect(() => {
        getData()
    }, [])
    return (
        <>
            <section className="hero">
                <div className="hero-overlay">
                    <h1>Welcome to My Blog</h1>
                    <p>Insights, stories, and ideas worth sharing</p>
                    <NavLink to="/bloglist"><button>Read Articles</button></NavLink>
                </div>
            </section>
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
                                </div>

                            </div>
                        </div>
                    ))}

                </div>
            </div>
        </>
    )
}

export default Home
