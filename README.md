# github-user-activity
This project is based on [roadmap.sh](https://roadmap.sh/projects/github-user-activity).

It uses github event API to fetch event data of the specified user.

## Usage:
First, make sure you installed `node` by running `node -v`.

Then, run `npm install` to install dependencies.

This app allows users to fetch event data with username, and provide optional filter
method to filter data based on event type. There is also an optional argument `<event_num>`
that limits the number of events listed.

### General Usage:
`node app.js github-activity <username> <event_num> [optional]`

### Filter:
`node app.js github-activity <username> filter <event_type> <event_num> [optional]`