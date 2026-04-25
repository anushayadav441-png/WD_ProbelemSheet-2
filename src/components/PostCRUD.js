import React, { useState, useEffect } from "react";

const API_URL = "https://jsonplaceholder.typicode.com/posts";

function PostCRUD() {
    const [posts, setPosts] = useState([]);
    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");
    const [editId, setEditId] = useState(null);

    // Load posts on component mount
    useEffect(() => {
        fetch(API_URL)
            .then((res) => res.json())
            .then((data) => setPosts(data.slice(0, 5)))
            .catch((err) => console.error("Error fetching posts:", err));
    }, []);

    // Handle Add or Update
    const handleSubmit = () => {
        if (!title || !body) return alert("Please fill in both fields");

        if (editId) {
            // UPDATE logic
            fetch(`${API_URL}/${editId}`, {
                method: "PUT",
                body: JSON.stringify({ title, body }),
                headers: { "Content-type": "application/json" },
            })
                .then(() => {
                    setPosts(posts.map((p) => (p.id === editId ? { ...p, title, body } : p)));
                    resetForm();
                });
        } else {
            // CREATE logic
            const newPost = { title, body, id: Date.now() }; // Using Date.now() for unique local ID
            fetch(API_URL, {
                method: "POST",
                body: JSON.stringify(newPost),
                headers: { "Content-type": "application/json" },
            })
                .then(() => {
                    setPosts([newPost, ...posts]);
                    resetForm();
                });
        }
    };

    // DELETE logic
    const deletePost = (id) => {
        fetch(`${API_URL}/${id}`, { method: "DELETE" })
            .then(() => setPosts(posts.filter((p) => p.id !== id)));
    };

    // Set form for editing
    const startEdit = (post) => {
        setEditId(post.id);
        setTitle(post.title);
        setBody(post.body);
    };

    const resetForm = () => {
        setEditId(null);
        setTitle("");
        setBody("");
    };

    return (
        <div className="container">
            <h1>Post Manager</h1>

            <div className="form">
                <input
                    placeholder="Post Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <textarea
                    placeholder="Post Body"
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                />
                <div className="btn-group">
                    {editId && <button onClick={resetForm} style={{ marginRight: '10px', background: '#e2e8f0', color: '#475569' }}>Cancel</button>}
                    <button className="add-btn" onClick={handleSubmit}>
                        {editId ? "Update Post" : "Add Post"}
                    </button>
                </div>
            </div>

            <h2>Recent Posts</h2>
            <table>
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Body</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {posts.map((post) => (
                        <tr key={post.id}>
                            <td style={{ fontWeight: '600' }}>{post.title}</td>
                            <td style={{ color: '#64748b' }}>{post.body}</td>
                            <td style={{ whiteSpace: 'nowrap' }}>
                                <button className="edit-btn" onClick={() => startEdit(post)}>Edit</button>
                                <button className="delete-btn" onClick={() => deletePost(post.id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default PostCRUD;
