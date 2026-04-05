# API Documentation

## Base URL

- **Development:** `http://localhost:3001`
- **Production:** `https://api.yourdomain.com`

---

## Authentication

Currently, the API does not require authentication. Rate limiting is applied per IP address.

**Rate Limits:**
- 10 requests per minute (default)
- Returns `429 Too Many Requests` if exceeded

---

## Endpoints

### 1. Improve Prompt

Analyzes and improves a prompt using the multi-agent system.

**Endpoint:** `POST /api/prompt/improve`

**Request Body:**
```json
{
  "prompt": "string"
}
```

**Request Constraints:**
- `prompt` is required
- Minimum length: 10 characters
- Maximum length: 5000 characters
- Must be a non-empty string

**Success Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "original_score": 3.5,
    "improved_score": 8.5,
    "improved_prompt": "Enhanced version of the prompt with best practices applied...",
    "variations": [
      "First alternative approach...",
      "Second alternative approach..."
    ],
    "explanation": "Summary of improvements made...\n\n**Key Improvements:**\n1. Added role assignment...",
    "intent": "The user wants to create a sorting function...",
    "category": "coding",
    "processing_time_ms": 7234
  }
}
```

**Error Response (400 Bad Request):**
```json
{
  "success": false,
  "error": "Prompt must be at least 10 characters long"
}
```

**Error Response (429 Too Many Requests):**
```json
{
  "success": false,
  "error": "Rate limit exceeded"
}
```

**Error Response (500 Internal Server Error):**
```json
{
  "success": false,
  "error": "Failed to improve prompt"
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:3001/api/prompt/improve \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Write a function to sort an array"
  }'
```

**JavaScript/TypeScript Example:**
```typescript
const response = await fetch('http://localhost:3001/api/prompt/improve', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    prompt: 'Write a function to sort an array'
  })
});

const data = await response.json();
console.log(data);
```

---

### 2. Health Check

Check if the API is running and responsive.

**Endpoint:** `GET /health`

**Success Response (200 OK):**
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T12:00:00.000Z",
  "service": "promptforge-ai-backend",
  "version": "1.0.0"
}
```

**cURL Example:**
```bash
curl http://localhost:3001/health
```

---

## Response Fields

### PromptImprovementResponse

| Field | Type | Description |
|-------|------|-------------|
| `success` | boolean | Whether the request succeeded |
| `data` | object | The improvement results (if successful) |
| `error` | string | Error message (if failed) |

### ImprovementData

| Field | Type | Description |
|-------|------|-------------|
| `original_score` | number | Score of original prompt (0-10) |
| `improved_score` | number | Score of improved prompt (0-10) |
| `improved_prompt` | string | The enhanced prompt |
| `variations` | string[] | 2-3 alternative prompt versions |
| `explanation` | string | Markdown-formatted explanation |
| `intent` | string | Extracted user intent |
| `category` | string | Prompt category |
| `processing_time_ms` | number | Total processing time in milliseconds |

### Categories

Possible category values:
- `coding` - Programming and software development
- `writing` - Creative writing, copywriting, content creation
- `business` - Business analysis, strategy, planning
- `research` - Information gathering, investigation
- `data_analysis` - Data processing, statistics, visualization
- `education` - Teaching, explaining concepts, tutoring
- `creative` - Art, design, brainstorming
- `general` - Conversational, general questions

---

## Error Handling

### HTTP Status Codes

| Code | Meaning | Description |
|------|---------|-------------|
| 200 | OK | Request successful |
| 400 | Bad Request | Invalid request body or parameters |
| 429 | Too Many Requests | Rate limit exceeded |
| 500 | Internal Server Error | Server-side error |

### Error Response Format

All errors follow this format:
```json
{
  "success": false,
  "error": "Human-readable error message"
}
```

### Common Errors

**Validation Errors:**
```json
{
  "success": false,
  "error": "Prompt cannot be empty"
}
```

**Rate Limit Error:**
```json
{
  "success": false,
  "error": "Rate limit exceeded. Please try again in 60 seconds."
}
```

**API Key Error (if authentication is enabled):**
```json
{
  "success": false,
  "error": "Invalid or missing API key"
}
```

---

## Agent Processing

The API uses a 4-phase parallel processing pipeline:

### Phase 1: Analysis (Parallel)
- Intent Analyzer Agent
- Prompt Critic Agent
- Prompt Scorer Agent

### Phase 2: Enhancement (Sequential)
- Prompt Enhancer Agent

### Phase 3: Post-Processing (Parallel)
- Variation Generator Agent
- Prompt Scorer Agent (for improved prompt)

### Phase 4: Explanation (Sequential)
- Explanation Agent

**Total Processing Time:** Typically 5-10 seconds

---

## Rate Limiting

### Default Limits
- **10 requests per minute** per IP address
- **60-second** time window

### Rate Limit Headers

Responses include rate limit information:
```
X-RateLimit-Limit: 10
X-RateLimit-Remaining: 7
X-RateLimit-Reset: 1609459200
```

### Handling Rate Limits

```typescript
async function improvePromptWithRetry(prompt: string, maxRetries = 3) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      const response = await fetch('/api/prompt/improve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt })
      });
      
      if (response.status === 429) {
        // Rate limited, wait and retry
        const retryAfter = parseInt(response.headers.get('Retry-After') || '60');
        await new Promise(resolve => setTimeout(resolve, retryAfter * 1000));
        continue;
      }
      
      return await response.json();
    } catch (error) {
      if (i === maxRetries - 1) throw error;
    }
  }
}
```

---

## Webhook Support (Future)

Future versions will support webhooks for long-running requests:

```json
POST /api/prompt/improve
{
  "prompt": "...",
  "webhook_url": "https://your-app.com/webhook"
}

Response:
{
  "request_id": "uuid",
  "status": "processing"
}

Webhook Payload:
{
  "request_id": "uuid",
  "status": "completed",
  "data": { ... }
}
```

---

## SDK Examples

### JavaScript/Node.js

```javascript
class PromptForgeClient {
  constructor(baseUrl = 'http://localhost:3001') {
    this.baseUrl = baseUrl;
  }

  async improvePrompt(prompt) {
    const response = await fetch(`${this.baseUrl}/api/prompt/improve`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt })
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Request failed');
    }

    return await response.json();
  }

  async healthCheck() {
    const response = await fetch(`${this.baseUrl}/health`);
    return await response.json();
  }
}

// Usage
const client = new PromptForgeClient();
const result = await client.improvePrompt('Write a sorting function');
console.log(result.data.improved_prompt);
```

### Python

```python
import requests

class PromptForgeClient:
    def __init__(self, base_url='http://localhost:3001'):
        self.base_url = base_url

    def improve_prompt(self, prompt):
        response = requests.post(
            f'{self.base_url}/api/prompt/improve',
            json={'prompt': prompt}
        )
        response.raise_for_status()
        return response.json()

    def health_check(self):
        response = requests.get(f'{self.base_url}/health')
        return response.json()

# Usage
client = PromptForgeClient()
result = client.improve_prompt('Write a sorting function')
print(result['data']['improved_prompt'])
```

---

## Performance Tips

1. **Batch Processing**: For multiple prompts, send requests sequentially to respect rate limits
2. **Caching**: Cache results for identical prompts
3. **Timeouts**: Set appropriate timeouts (30+ seconds)
4. **Error Handling**: Implement retry logic with exponential backoff

---

## Support

For API issues or questions:
- GitHub Issues: [link]
- Email: api-support@promptforge-ai.example.com
- Documentation: https://docs.promptforge-ai.example.com
