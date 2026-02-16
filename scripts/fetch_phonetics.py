import re
import json
import time
import urllib.request
import urllib.error
import os

WORDS_FILE = '../js/words.js'
API_URL = 'https://api.dictionaryapi.dev/api/v2/entries/en/'

def fetch_phonetic(word):
    url = API_URL + word
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    
    retries = 3
    base_delay = 2
    
    for i in range(retries):
        try:
            with urllib.request.urlopen(req) as response:
                data = json.loads(response.read().decode())
                if isinstance(data, list) and len(data) > 0:
                    entry = data[0]
                    if 'phonetic' in entry:
                        return entry['phonetic']
                    if 'phonetics' in entry:
                        for p in entry['phonetics']:
                            if 'text' in p and p['text']:
                                return p['text']
                return None # Not found
        except urllib.error.HTTPError as e:
            if e.code == 429: # Too Many Requests
                wait = (i + 1) * 5
                print(f"    Rate limited (429). Waiting {wait}s...")
                time.sleep(wait)
                continue
            elif e.code == 404:
                return None
            else:
                print(f"    HTTP Error {e.code} for {word}")
                return None
        except Exception as e:
            print(f"    Error fetching {word}: {e}")
            return None
    return None

def main():
    print("Reading words.js...")
    with open(WORDS_FILE, 'r', encoding='utf-8') as f:
        content = f.read()

    # Find all words
    words = re.findall(r'word: "([^"]+)"', content)
    print(f"Found {len(words)} words.")
    
    count = 0
    updated_count = 0
    
    for word in words:
        count += 1
        
        # Check if already processed
        # Look for: word: "apple", ... phonetic:
        # We need to find the specific entry for this word.
        # Regex: word: "apple"(.*?)(phonetic:|})
        
        # Simpler: check if we can match the word followed by phonetic key before the next "word:" or end of object
        # But global search is risky if "phonetic" is in a sentence.
        # Let's rely on strict structure:
        # word: "apple", meaning: "...", partOfSpeech: "...", btsSentence: "..."
        
        # Let's check specifically for the insertion point.
        # We insert after word: "apple", 
        pattern = f'word: "{word}",'
        
        # Check if "phonetic:" follows immediately in the file content logic?
        # Actually, let's just look at the context around the word.
        # We can extract the snippet for this word.
        
        # Find start index of this word definition
        idx = content.find(f'word: "{word}"')
        if idx == -1: continue
        
        # Find the end of this object (closing brace) or next word
        # Just look ahead a bit.
        snippet = content[idx:idx+500]
        
        if 'phonetic:' in snippet.split('btsSentence')[0]: # heuristic: phonetic usually before sentence
             print(f"[{count}/{len(words)}] Skipping {word} (already has phonetic)")
             continue
             
        print(f"[{count}/{len(words)}] Fetching phonetic for: {word}")
        phonetic = fetch_phonetic(word)
        
        if phonetic:
            print(f"  -> {phonetic}")
            # Insert phonetic after word: "apple",
            # We replace 'word: "apple",' with 'word: "apple", phonetic: "/.../",'
            
            replacement = f'word: "{word}", phonetic: "{phonetic}",'
            content = content.replace(f'word: "{word}",', replacement, 1)
            updated_count += 1
        else:
            print("  -> Not found")
            # Mark as not found to avoid refetching? 
            # We can add phonetic: "", or just leave it.
            # Choosing to leave it so we can retry later if needed, but for now it's fine.
            # Actually, to make "Resume" work for 404s, we should add empty phonetic.
            replacement = f'word: "{word}", phonetic: "",'
            content = content.replace(f'word: "{word}",', replacement, 1)
            updated_count += 1
        
        # Save every 5 updates
        if updated_count % 5 == 0:
            print("Saving progress...")
            with open(WORDS_FILE, 'w', encoding='utf-8') as f:
                f.write(content)
        
        time.sleep(2.0) # Be nice to the API

    # Final save
    print("Final save...")
    with open(WORDS_FILE, 'w', encoding='utf-8') as f:
        f.write(content)
    print("Done!")

if __name__ == "__main__":
    main()
