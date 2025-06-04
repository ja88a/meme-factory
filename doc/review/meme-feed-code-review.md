# Meme Feed code review

## Performance analysis

The code currently loads ALL the memes at once when the user lands on the feed page. For each meme, all their comments are loaded, and for each of these comments, the author information are requested through a REST API call.

For each comment, we request the API to get the author information. Most comments have the same author, leading to request X times the same information.

Tons of API calls are performed at initial load: these calls must be split and the data be locally cached.
