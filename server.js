const express=require('express');
const path=require('path');

const app=express();
const PORT=process.env.PORT || 3000;

app.use(express.urlencoded({extended:true}));

app.set('view engine','ejs');
app.set('views',path.join(__dirname,'views'));

// Utility helper to render styled validation error page directly from server
function renderError(res, message) {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Validation Failed</title>
      <link rel="preconnect" href="https://fonts.googleapis.com">
      <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
      <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700&display=swap" rel="stylesheet">
      <style>
        body {
          background: #090d16;
          background-image: radial-gradient(at 50% 50%, rgba(239, 68, 68, 0.1) 0px, transparent 50%);
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #f8fafc;
          font-family: 'Plus Jakarta Sans', sans-serif;
          margin: 0;
          padding: 2rem;
        }
        .card {
          background: rgba(255, 255, 255, 0.02);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(239, 68, 68, 0.2);
          border-radius: 20px;
          padding: 2.5rem;
          max-width: 450px;
          width: 100%;
          text-align: center;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
        }
        .error-icon {
          width: 64px;
          height: 64px;
          background: rgba(239, 68, 68, 0.1);
          border: 2px solid #ef4444;
          color: #ef4444;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2rem;
          font-weight: bold;
          margin: 0 auto 1.5rem;
        }
        h1 {
          font-size: 1.5rem;
          margin-bottom: 0.5rem;
          color: #ef4444;
          font-weight: 700;
        }
        p {
          color: #94a3b8;
          font-size: 0.95rem;
          margin-bottom: 2rem;
          line-height: 1.5;
        }
        .back-btn {
          display: inline-block;
          width: 100%;
          padding: 0.85rem;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 10px;
          color: #f8fafc;
          text-decoration: none;
          font-weight: 600;
          transition: all 0.2s ease;
        }
        .back-btn:hover {
          background: rgba(255, 255, 255, 0.12);
        }
      </style>
    </head>
    <body>
      <div class="card">
        <div class="error-icon">!</div>
        <h1>Validation Failed</h1>
        <p>${message}</p>
        <a href="/#register" class="back-btn">Go Back & Try Again</a>
      </div>
    </body>
    </html>
  `);
}

app.get('/',(req,res)=>{
  res.sendFile(path.join(__dirname,'index.html'));
});

app.post('/submit',(req,res)=>{
  const {username,password,email}=req.body;

  // Complexity rules validation: 8+ chars, uppercase, lowercase, digit, and special char
  const strong=/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

  if(!strong.test(password)){
    return renderError(res, 'Password does not meet validation complexity parameters. It must be at least 8 characters long, containing uppercase, lowercase, numbers, and special symbols.');
  }

  res.render('result',{
    username,
    email
  });
});

app.listen(PORT,()=>{
  console.log(`Server running at http://localhost:${PORT}`);
});
