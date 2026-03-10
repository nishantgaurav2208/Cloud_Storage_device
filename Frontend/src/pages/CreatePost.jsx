import React, { useState } from 'react'
import axios from 'axios'

const CreatePost = () => {
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [imagePreview, setImagePreview] = useState(null);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');

        const formData = new FormData(e.target);
        
        try {
            const response = await axios.post('http://localhost:3000/create-post', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });
            
            setMessage('✓ Post created successfully!');
            e.target.reset();
            setImagePreview(null);
            
            setTimeout(() => {
                setMessage('');
            }, 3000);
        } catch (error) {
            console.error("Error creating post:", error);
            setMessage('✗ Error creating post. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className='create-post-section'>
            <h1>✨ Create Post</h1>
            <form onSubmit={handleSubmit}>
                {imagePreview && (
                    <div className='image-preview'>
                        <img src={imagePreview} alt='Preview' />
                    </div>
                )}
                <input 
                    type='file' 
                    name='image' 
                    accept="image/*"
                    onChange={handleImageChange}
                    required
                    disabled={loading}
                />
                <input 
                    type='text' 
                    name="caption" 
                    placeholder="Write a caption..." 
                    required
                    disabled={loading}
                />
                <button type='submit' disabled={loading}>
                    {loading ? 'Posting...' : '📤 Share Post'}
                </button>
                {message && <p className='form-message'>{message}</p>}
            </form>
        </section>
    );
};

export default CreatePost;