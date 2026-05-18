import axios from 'axios';

try {
    const res = await axios.get('http://localhost:4000/');
    console.log('Backend response:', res.data);
} catch (error) {
    console.error('Backend connection failed:', error.message);
}
