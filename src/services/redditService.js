export const getRedditPosts = async (city) => {
    try {
        const query = encodeURIComponent(city);
        
        const url = `https://www.reddit.com/search.json?q=${query}&limit=6&sort=hot`;

        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }

        const data = await response.json();
        
        const posts = data.data.children.map(child => {
            const post = child.data;
            return {
                title: post.title,
                author: post.author,
                score: post.score,
                url: `https://www.reddit.com${post.permalink}`,
                subreddit: post.subreddit_name_prefixed
            };
        });

        return posts; 

    } catch (error) {
        console.error("Fallo la conexión con Reddit API:", error);
        return []; 
    }
};