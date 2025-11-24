import requests
import json
import os

# Configuration
NOTION_TOKEN = "ntn_y2463553883a6C1Ql6GWItgfrsD8NrKOx5Lgb8vOZI59MK"
PAGE_ID = "2b5092d6-d95b-80ab-b467-c7c816b7afc8"
OUTPUT_FILE = "requirements.md"

HEADERS = {
    "Authorization": f"Bearer {NOTION_TOKEN}",
    "Content-Type": "application/json",
    "Notion-Version": "2022-06-28"
}



def get_blocks(block_id):
    url = f"https://api.notion.com/v1/blocks/{block_id}/children"
    blocks = []
    has_more = True
    start_cursor = None
    
    while has_more:
        params = {"page_size": 100}
        if start_cursor:
            params["start_cursor"] = start_cursor
            
        response = requests.get(url, headers=HEADERS, params=params)
        response.raise_for_status()
        data = response.json()
        
        blocks.extend(data["results"])
        has_more = data["has_more"]
        start_cursor = data["next_cursor"]
        
    return blocks

def rich_text_to_md(rich_text_list):
    text = ""
    for rt in rich_text_list:
        content = rt["plain_text"]
        if rt["annotations"]["bold"]:
            content = f"**{content}**"
        if rt["annotations"]["italic"]:
            content = f"*{content}*"
        if rt["annotations"]["code"]:
            content = f"`{content}`"
        if rt["annotations"]["strikethrough"]:
            content = f"~~{content}~~"
        if rt.get("href"):
            content = f"[{content}]({rt['href']})"
        text += content
    return text

def block_to_md(block):
    btype = block["type"]
    content = ""
    
    if btype == "paragraph":
        text = rich_text_to_md(block["paragraph"]["rich_text"])
        content = f"{text}\n\n"
        
    elif btype in ["heading_1", "heading_2", "heading_3"]:
        level = int(btype.split("_")[1])
        text = rich_text_to_md(block[btype]["rich_text"])
        content = f"{'#' * level} {text}\n\n"
        
    elif btype == "bulleted_list_item":
        text = rich_text_to_md(block["bulleted_list_item"]["rich_text"])
        content = f"- {text}\n"
        
    elif btype == "numbered_list_item":
        text = rich_text_to_md(block["numbered_list_item"]["rich_text"])
        content = f"1. {text}\n"
        
    elif btype == "to_do":
        checked = "x" if block["to_do"]["checked"] else " "
        text = rich_text_to_md(block["to_do"]["rich_text"])
        content = f"- [{checked}] {text}\n"
        
    elif btype == "code":
        language = block["code"]["language"]
        text = rich_text_to_md(block["code"]["rich_text"])
        content = f"```{language}\n{text}\n```\n\n"
        
    elif btype == "quote":
        text = rich_text_to_md(block["quote"]["rich_text"])
        content = f"> {text}\n\n"
        
    elif btype == "divider":
        content = "---\n\n"
        
    # Handle children (nested blocks)
    if block["has_children"]:
        children = get_blocks(block["id"])
        for child in children:
            child_md = block_to_md(child)
            # Indent child content
            indented = "\n".join(["    " + line if line.strip() else line for line in child_md.split("\n")])
            content += indented + "\n"
            
    return content

def get_page_details(page_id):
    url = f"https://api.notion.com/v1/pages/{page_id}"
    response = requests.get(url, headers=HEADERS)
    response.raise_for_status()
    data = response.json()
    return data

def format_property(name, prop):
    content = ""
    if prop["type"] == "rich_text":
        text = rich_text_to_md(prop["rich_text"])
        if text.strip():
            content = f"## {name}\n\n{text}\n\n"
    elif prop["type"] == "select":
        if prop["select"]:
            content = f"**{name}**: {prop['select']['name']}\n\n"
    elif prop["type"] == "people":
        names = [p.get("name", "Unknown") for p in prop["people"]]
        if names:
            content = f"**{name}**: {', '.join(names)}\n\n"
    return content

def main():
    import sys
    
    # Accept page ID from command line or use default
    page_id = sys.argv[1] if len(sys.argv) > 1 else PAGE_ID
    
    print(f"Fetching requirements from page {page_id}...")
    try:
        page_data = get_page_details(page_id)
        
        # Extract Title
        title = "Untitled"
        properties = page_data.get("properties", {})
        
        # Extract Short ID
        short_id = "unknown"
        if "ID" in properties and properties["ID"]["type"] == "unique_id":
            short_id = str(properties["ID"]["unique_id"]["number"])
            
        for prop in properties.values():
            if prop["id"] == "title" and prop["title"]:
                title = prop["title"][0]["plain_text"]
                break
                
        print(f"Page Title: {title}")
        print(f"Short ID: {short_id}")
        
        # Use Short ID for filename
        output_filename = f"requirements_{short_id}.md"
        
        markdown_content = f"# {title}\n\n"
        markdown_content += f"**ID**: `{short_id}`\n"
        markdown_content += f"**Notion Page ID**: `{page_id}`\n\n"
        
        # Process specific properties in order
        priority_props = ["Status", "Priority", "Owner", "Description", "Acceptance Criteria", "Gherkin Stories"]
        
        for name in priority_props:
            if name in properties:
                markdown_content += format_property(name, properties[name])
        
        # Process Page Content (Blocks)
        blocks = get_blocks(page_id)
        print(f"Found {len(blocks)} blocks.")
        
        if blocks:
            markdown_content += "## Page Content\n\n"
            for block in blocks:
                md = block_to_md(block)
                if md.strip():
                    markdown_content += md
            
        with open(output_filename, "w") as f:
            f.write(markdown_content)
            
        print(f"Successfully saved to {output_filename}")
        
    except Exception as e:
        print(f"Error: {e}")
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    main()

