import express from "express";

const app = express();

const PORT = Number(process.env.PORT || 3001);

app.listen(PORT, function (error) {
  if (error) {
    console.error(`Could not start server on port ${PORT}: ${error.message}`);
    process.exit(1);
  }
  console.log(`http://localhost:${PORT}`);
});
