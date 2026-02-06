import { Octokit } from "octokit";

const octokit = new Octokit();

function handleResponse(res) {
    const events = res.data;
    const args = process.argv.slice(4);
    if (args.length === 0) {
        console.log(events);
        return;
    } 
    const [keyword, eventType, eventNum] = args;
    if (keyword === 'filter') {
        if (!eventType) {
            throw new Error("Usage: node app.js github-activity <username> filter <event_type> <event_num> [optional]");
        } else {
            const result = events.filter((event) => event.type === eventType);
            if (result.length > 0) {
                if (!eventNum) {
                    console.log(result);
                } else {
                    const eventLength = Number.parseInt(eventNum);
                    if (!Number.isInteger(eventLength) || eventLength <= 0) {
                        throw new Error("<event_num> must be a positive integer!");
                    }
                    console.log(result.slice(0, Math.min(result.length, eventLength)));
                }
                
            } else {
                throw new Error(`Can't find event with event type ${eventType}. Check out available event types here: https://docs.github.com/en/rest/using-the-rest-api/github-event-types?apiVersion=2022-11-28`);
            }
        }
    } else {
        const eventLength = Number.parseInt(keyword);
        if (!Number.isInteger(eventLength) || eventLength <= 0) {
            throw new Error("<event_num> must be a positive integer!");
        }
        console.log(events.slice(0, Math.min(events.length, eventLength)));
    }
}

function parseUsername() {
    const args = process.argv.slice(2);
    if (args[0] !== 'github-activity') {
        throw new Error("Usage: node app.js github-activity <username>");
    }
    const username = args[1];
    return username;
}

function main() {
    const username = parseUsername();
    octokit.request('GET /users/{username}/events/public', {
        username: username,
        headers: {
            'X-GitHub-Api-Version': '2022-11-28'
        }
    })
    .then(res => handleResponse(res))
    .catch(err => console.error(err));
}

try {
    main();
} catch (err) {
    console.error(err.message);
    process.exit(1);
}