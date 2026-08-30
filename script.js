const text = document.getElementById('password')
const button = document.getElementById('btn')
const result = document.getElementById('result')

async function digestMessage(message) {
  const msgUint8 = new TextEncoder().encode(message);
  const hashBuffer = await window.crypto.subtle.digest("SHA-1", msgUint8);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  return hashHex;
}

button.addEventListener('click', async () => {
  const hashtext =await  digestMessage(text.value);
 
  const pwn = await checkPwned(hashtext)
  result.textContent = pwn

});

async function checkPwned(hash) {
  const prefix = hash.slice(0, 5).toUpperCase();
  const suffix = hash.slice(5).toUpperCase();

  const res = await fetch(`https://api.pwnedpasswords.com/range/${prefix}`);
  const textlist = await res.text(); 

  const lines = textlist.split('\n');
  const match = lines.find(line => line.startsWith(suffix));

  if (match) {
    const count = match.split(':')[1];
    return `Found in ${count.trim()} breaches`;
  }
  else {
  
  return " Not found in any known breach";
  }
  
}
