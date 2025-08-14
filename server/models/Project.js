import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    technologies: [{
        type: String
    }],
    images: [{
        type: String
    }],
    liveUrl: String,
    githubUrl: String,
    featured: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});

export default mongoose.model('Project', projectSchema);
