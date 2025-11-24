import requests
import json

NOTION_TOKEN = "ntn_y2463553883a6C1Ql6GWItgfrsD8NrKOx5Lgb8vOZI59MK"
HEADERS = {
    "Authorization": f"Bearer {NOTION_TOKEN}",
    "Content-Type": "application/json",
    "Notion-Version": "2022-06-28"
}

def search_pages():
    url = "https://api.notion.com/v1/search"
    payload = {
        "filter": {
            "value": "page",
            "property": "object"
        },
        "sort": {
            "direction": "descending",
            "timestamp": "last_edited_time"
        }
    }
    
    try:
        response = requests.post(url, json=payload, headers=HEADERS)
        response.raise_for_status()
        data = response.json()
        
        results = data.get("results", [])
        print(f"Found {len(results)} accessible pages/databases:")
        for item in results:
            title = "Untitled"
            if "properties" in item:
                # Try to find title in properties (for databases/pages)
                for prop in item["properties"].values():
                    if prop["id"] == "title":
                        if prop["title"]:
                            title = prop["title"][0]["plain_text"]
                        break
            
            # Fallback for page title if not in properties (sometimes it's in 'title' key for pages?)
            # Actually for pages it's usually in properties -> title. 
            # Let's check for 'icon' or 'url' to identify.
            
            obj_type = item["object"]
            obj_id = item["id"]
            url = item.get("url", "No URL")
            print(f"- [{obj_type}] {title} (ID: {obj_id})")
            print(f"  URL: {url}")
            
    except requests.exceptions.RequestException as e:
        print(f"Error connecting to Notion: {e}")
        if hasattr(e, 'response') and e.response is not None:
            print(f"Response: {e.response.text}")

if __name__ == "__main__":
    search_pages()
