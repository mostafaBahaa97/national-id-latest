const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  try {
    if (req.method === 'POST') {
      const { action, username, password, idNumber } = req.body;

      if (action === 'login') {
        const { data, error } = await supabase
          .from('users')
          .select('username, password, is_active')
          .eq('username', username)
          .eq('password', password)
          .single();

        if (error || !data) {
          return res.status(401).json({ error: 'Invalid credentials' });
        }

        if (!data.is_active) {
          return res.status(403).json({ error: 'Account disabled' });
        }

        return res.status(200).json({ success: true, username: data.username });
      }

      if (action === 'checkDuplicate') {
        const { data, error } = await supabase
          .from('national_id')
          .select('id_number, username')
          .eq('id_number', idNumber);

        if (error) throw error;
        return res.status(200).json({ duplicate: data.length > 0 ? data[0] : null });
      }

      if (action === 'saveId') {
        const { data, error } = await supabase
          .from('national_id')
          .insert([
            {
              id_number: idNumber,
              username: username,
              created_at: new Date().toISOString()
            }
          ]);

        if (error) throw error;
        return res.status(200).json({ success: true });
      }
    }

    res.status(400).json({ error: 'Invalid request' });
  } catch (error) {
    console.error('API Error:', error);
    res.status(500).json({ error: error.message });
  }
};
