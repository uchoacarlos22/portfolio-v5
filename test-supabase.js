import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://plliqgruwhfudhiyewso.supabase.co';
const supabaseKey = 'sb_publishable_vj3dYs03DQw0F8qSZ0mqoA_ya4OSsPG';
const supabase = createClient(supabaseUrl, supabaseKey);

async function test() {
  console.log('Fetching projects...');
  const { data, error } = await supabase.from('projects').select('*');
  
  if (error) {
    console.error('Error:', error);
    return;
  }
  
  console.log('Data found:', JSON.stringify(data, null, 2));
}

test();
