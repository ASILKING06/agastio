const axios = require('axios');

exports.askAI = async (req, res) => {
  const { prompt } = req.body;
  try {
    const openaiRes = await axios.post('https://api.openai.com/v1/completions', {
      model: 'text-davinci-003',
      prompt,
      max_tokens: 100,
    }, {
      headers: { Authorization: `Bearer ${process.env.OPENAI_KEY}` }
    });

    res.json({ reply: openaiRes.data.choices[0].text.trim() });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
