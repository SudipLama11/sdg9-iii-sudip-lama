# Network Investigation – InfraTrack

## 1. Introduction

This document explains how the InfraTrack website communicates over the internet. The website is hosted using GitHub Pages and uses HTTPS to provide secure access.

Website URL:
https://sudiplama11.github.io/sdg9-iii-sudip-lama/

## 2. HTTP Request and Response

I used Google Chrome Developer Tools to inspect network requests.

The website loads its infrastructure records from `data.json` using JavaScript fetch().

Observed request details:

| Property | Result |
|---|---|
| Requested file | data.json |
| Request method | GET |
| Status code | 200 OK |
| Request type | Fetch |
| Initiator | script.js |
| Server | GitHub.com |

A GET request is used to retrieve data from the server.

The status code 200 means the request was successful.

## 3. Response Headers

I inspected the response headers of `data.json` using Chrome Developer Tools.

Three important response headers were:

| Header | Observed Value | Explanation |
|---|---|---|
| Content-Type | application/json; charset=utf-8 | Indicates that the response contains JSON data encoded using UTF-8. |
| Cache-Control | max-age=600 | Allows the browser to cache the response for 600 seconds. |
| ETag | W/"6b2404cd-18a0" | Identifies a version of the resource and helps with cache validation. |

Other observed details:

- Content-Encoding: gzip
- Content-Length: 1811
- Server: GitHub.com

## 4. Browser Caching

I inspected the website using the Network tab in Chrome Developer Tools.

During the inspection, I observed:

- The website document returned status 304.
- The `style.css` file returned status 200 and was loaded from disk cache.
- The `script.js` file returned status 200 and was loaded from disk cache.
- The `data.json` file returned status 200 and was loaded from disk cache.

HTTP status 304 means Not Modified. It indicates that the browser can use its cached copy because the resource has not changed.

Browser caching helps reduce unnecessary downloads and improves website loading speed.

## 5. DNS Lookup

I used the `nslookup` command in the VS Code terminal to check the DNS information.

Command:

```bash
nslookup sudiplama11.github.io
```

Observed DNS information:

- DNS server: 192.168.18.1
- Hostname: sudiplama11.github.io

IPv4 addresses returned:

- 185.199.108.153
- 185.199.109.153
- 185.199.110.153
- 185.199.111.153

IPv6 addresses were also returned.

DNS (Domain Name System) translates domain names into IP addresses so browsers can locate servers on the internet.

## 6. URL Anatomy

Website URL:

https://sudiplama11.github.io/sdg9-iii-sudip-lama/

Its parts are:

| Component | Value | Meaning |
|---|---|---|
| Protocol | https | Secure communication protocol |
| Domain | sudiplama11.github.io | Website hostname |
| Path | /sdg9-iii-sudip-lama/ | Repository website path |

HTTPS encrypts communication between the browser and the website server.

## 7. Static and Dynamic Content

### Static Content

Static content is delivered as stored files without being generated separately for each visitor.

Examples in InfraTrack:
- HTML structure
- CSS stylesheet
- JavaScript file
- Original JSON data

### Dynamic Content

Dynamic content changes based on user interaction or application logic.

Examples in InfraTrack:
- Searching infrastructure problems
- Filtering by category
- Sorting by affected households
- Updating summary statistics
- Submitting new reports
- Saving favourite problems using localStorage

JavaScript handles these interactions in the browser.

## 8. Conclusion

Through this investigation, I learned how HTTP requests, response headers, browser caching, DNS lookup, HTTPS, and URL structures work.

I also learned how a browser loads JSON data from a hosted website and how JavaScript makes a static website interactive.