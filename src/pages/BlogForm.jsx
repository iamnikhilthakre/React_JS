import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";


const BlogForm = () => {
  const API = "http://localhost:3005/posts"
  const [formData, setFormData] = useState({
    title: "",
    image: "",
    body: ""
  })
  const { id } = useParams()
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (id) {
      await axios.put(`${API}/${id}`, formData);
      alert("Blog updated successfully!");
    } else {
      await axios.post(API, formData);
      alert("Blog created successfully!");
    }

    navigate("/")

    setFormData({
      title: "",
      image: "",
      body: ""
    })

  }

  useEffect(() => {
    if (id) {
      axios.get(`${API}/${id}`)
        .then((res) => {
          setFormData(res.data);
        })
        .catch((err) => {
          console.log(err);
        });
    }
  }, [id]);



  return (
    <div className="container my-5">
      <div className="form-card mx-auto">
        <h2 className="form-title">Create Blog Post</h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Title</label>
            <input
              type="text"
              name="title"
              className="form-control custom-input"
              placeholder="Enter blog title"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Image URL</label>
            <input
              type="text"
              name="image"
              className="form-control custom-input"
              placeholder="Paste image link"
              value={formData.image}
              onChange={handleChange}
              required
            />
          </div>


          <div className="mb-3">
            <label className="form-label">Content</label>
            <textarea
              name="body"
              rows="5"
              className="form-control custom-input"
              placeholder="Write your blog content..."
              value={formData.body}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <button type="submit" className="btn submit-btn w-100">
            Publish Blog
          </button>
        </form>
      </div>
    </div>
  );
};

export default BlogForm;