const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;
const dataDir = path.join(__dirname, 'data');

if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
}

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname)));

function saveSubmission(filename, submission) {
    const filePath = path.join(dataDir, filename);
    let currentData = [];

    if (fs.existsSync(filePath)) {
        try {
            currentData = JSON.parse(fs.readFileSync(filePath, 'utf8')) || [];
        } catch (error) {
            currentData = [];
        }
    }

    currentData.push(submission);
    fs.writeFileSync(filePath, JSON.stringify(currentData, null, 2), 'utf8');
}

app.post('/api/contact', (req, res) => {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
        return res.status(400).json({ error: 'Please complete all required fields.' });
    }

    const entry = {
        id: Date.now(),
        name,
        email,
        subject,
        message,
        submittedAt: new Date().toISOString()
    };

    try {
        saveSubmission('contact-submissions.json', entry);
        console.log('New contact submission:', entry);
        return res.json({ success: true });
    } catch (error) {
        console.error('Contact save error:', error);
        return res.status(500).json({ error: 'Unable to save contact submission.' });
    }
});

app.post('/api/register', (req, res) => {
    const { firstName, lastName, phone, email, registrationDate, gender, location, course, reason } = req.body;

    if (!firstName || !lastName || !phone || !email || !registrationDate || !gender || !location || !course || !reason) {
        return res.status(400).json({ error: 'Please complete all required registration fields.' });
    }

    const entry = {
        id: Date.now(),
        firstName,
        lastName,
        phone,
        email,
        registrationDate,
        gender,
        location,
        course,
        reason,
        submittedAt: new Date().toISOString()
    };

    try {
        saveSubmission('registration-submissions.json', entry);
        console.log('New registration submission:', entry);
        return res.json({ success: true });
    } catch (error) {
        console.error('Registration save error:', error);
        return res.status(500).json({ error: 'Unable to save registration submission.' });
    }
});

// View all registrations
app.get('/admin/registrations', (req, res) => {
    const filePath = path.join(dataDir, 'registration-submissions.json');
    
    if (!fs.existsSync(filePath)) {
        return res.json([]);
    }

    try {
        const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
        return res.json(data);
    } catch (error) {
        return res.json([]);
    }
});

// View all contacts
app.get('/admin/contacts', (req, res) => {
    const filePath = path.join(dataDir, 'contact-submissions.json');
    
    if (!fs.existsSync(filePath)) {
        return res.json([]);
    }

    try {
        const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
        return res.json(data);
    } catch (error) {
        return res.json([]);
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`View registrations: http://localhost:${PORT}/admin/registrations`);
});


