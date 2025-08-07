import { useState } from 'react'
import axios from 'axios';
import './App.css'
import { Container, Typography, Box, TextField, FormControl, InputLabel, Select, MenuItem, Button, CircularProgress } from '@mui/material';

function App() {
  const [emailContent, setEmailContent] = useState('');
  const [tone, setTone] = useState('');
  const [generatedareply,setGeneratedReply] = useState('');
  const [loading,setLoading] = useState(false);
  const [error,setError] = useState();

  const handledSubmit = async() =>{
    setLoading(true);
    setError('');
    try {
      const response = await axios.post("http://localhost:8080/api/email/generate",{
        emailContent,
        tone
      });
      setGeneratedReply(typeof response.data === 'string' ? response.data:JSON.stringify(response.data));
    } catch (error) {
      setError('Failed to generate email reply. Please Try again');
      console.error(error);
    }finally{
      setLoading(false)
    }
  }

  return (
    <Container maxWidth="md" sx={{py:4}}>
      <Typography variant='h3' component="h1" gutterBottom>Email App Generator</Typography>
      <Box sx = {{mx:3}}>
        <TextField
        fullWidth
        multiline
        rows={6}
        variant='outlined'
        label="Original Email emailContent"
        value={emailContent || ''}
        onChange={(e) => setEmailContent(e.target.value)}
        sx={{mb:2}}
        />
        <FormControl fullWidth sx={{ mb:2 }}>
          <InputLabel>Tone(Optional)</InputLabel>
          <Select
            value={tone || ''}
            label={"Tone(Optional)"}
            onChange={(e)=>setTone(e.target.value)}>
              <MenuItem value="">None</MenuItem>
              <MenuItem value="Professional">Professional</MenuItem>
              <MenuItem value="friendly">friendly</MenuItem>
              <MenuItem value="funny">funny</MenuItem>
              <MenuItem value="casual">casual</MenuItem>
          </Select>
        </FormControl>
        <Button
          variant='contained'
            onClick={handledSubmit}
            disabled={!emailContent || loading}
            fullWidth>
          {loading ? <CircularProgress size={24}/>:"Generate Reply"}
          
        </Button>
      </Box>
      {error &&
      (<Typography color='error' sc = {{mb:2}}>
        {error}
        </Typography>
      )}
      {generatedareply && (
        <Box sx={{mt:3}}>
          <Typography variant='h6' gutterBottom>
          Generated Reply:
          </Typography>
          <TextField
          fullWidth
          multiline
          rows={6}
          variant='outlined'
          value={generatedareply || ''}
          inputProps={{readOnly:true}}/>
        <Button
        variant='outlined'
        sx={{mt:2}}
        onClick={()=> navigator.clipboard.writeText(generatedareply)}>
          Copy to clipboard
        </Button>
        </Box>
      )}
    </Container>
  )
}

export default App
