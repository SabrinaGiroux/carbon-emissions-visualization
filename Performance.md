# Performance of 520-Web-Project-Hoang-Patel-Giroux

## Introduction and Methodology

<!-- Briefly state how you gathered data about app performance, and in what environment 
(which browsers, what browser versions, what kind of device, OS,
width and height of viewport as reported in the console with `window.screen`) -->

To gather data about performance, we each used different devices. We all used Chrome to 

## Baseline Performance

The tools didn't always detect every performance issue we saw as a user. We often had to use them in combination with our observations to figure out what was happening.

**React Profiler:**
 - used to see when components are rendering and why
 - initially, MapEmissions was re-rendering each time it's parent did


**Lighthouse Performance**
- used to flag any performance issues
- initially, we saw issues with non cached assets, enormous network payloads, and large javascript sizes

**Network Tab:**
- used to see file load times, sizes, and response / request headers
- before caching, showed slow fetch/load times 

## Summary of Changes 

### Change 1: Compression
As seen by the images in the link above, the compression really imporved our performance. Before we added compression, we could see that there were big files that took a lot of time loading on our browser because of the sheer size of it. After adding compression, we could see a huge improvement in loading time. Noticeably, from the link above, the load time improved from 920ms to 345ms.

Lead: **Hoang**
Link: https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams/teamhoangmaheksabrina/520-project-patel-nguyen-giroux/-/blame/38a08bceebfb7ac6e8accfb80d985ac4aa096a2e/Server/app.js?page=1 

Link (image proof): https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams/teamhoangmaheksabrina/520-project-patel-nguyen-giroux/-/merge_requests/66 


### Change 2: Browser Caching
For browser caching, I first checked by setting the cache control for the countries route. I noticed in the network tab that time to get file went from 123ms to 3ms, a really good improvement. I then added a middleware route in app.js that sets the cache control header for each route. It increased the load time for each route, on the second load of the website.

Lead: **Sabrina**
Link: https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams/teamhoangmaheksabrina/520-project-patel-nguyen-giroux/-/commit/1f1d9bdb2c95f35bfd01c38e060d5960657c7588


### Change 3: Memoize
I didn't notice much change. I switched to the staging branch and then my branch and then compared the improvement to see that not much has changed. Performance was still at 54. The only difference according to the screenshots was that the "Avoid enormous network payloads" was 0,005 KiB lighter. We decided that since memoize was increasing our performance by that much, we didn't do it to other files other than CountryEmissionAnimalChart.jsx and MapEmission.jsx.

Lead: **Hoang**
Link: https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams/teamhoangmaheksabrina/520-project-patel-nguyen-giroux/-/blame/staging/Client/src/Components/MapEmission.jsx?ref_type=heads#L23 at line 23 and 57

Link (image proof): https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams/teamhoangmaheksabrina/520-project-patel-nguyen-giroux/-/merge_requests/68




### Change 4: Resource Loading
I didn't notice much of a difference when preloading the image. However, adding lazy loading to certain components noticeably improved our Lighthouse report. This makes sense because lazy loading only load elements until they’re needed, which reduces the initial page payload and improves metrics.

We can also add browser lazy loading, which consists of the browser itself deciding on what should be loaded based on the screen position. Adding will make it that only the relevant content would be displayed on the screen and lower the cache and fetch time.

Lead: **Mahek**
Link:
- Image loading: https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams/teamhoangmaheksabrina/520-project-patel-nguyen-giroux/-/blame/staging/Client/index.html?ref_type=heads#L7
- Suspense: 
    - https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams/teamhoangmaheksabrina/520-project-patel-nguyen-giroux/-/blame/staging/Client/src/Components/GlobeMarkers.jsx?ref_type=heads#L2
    - https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams/teamhoangmaheksabrina/520-project-patel-nguyen-giroux/-/blame/staging/Client/src/Components/MapEmission.jsx?ref_type=heads#L5 at line 10 and 33


### Change 5: Minify Javascript

One of the problems listed on our Lighthouse Performance report was the size of our javascript files and a recommendation was to minify them. A specific tool I found to do so was Terser, which similar to uglify makes code unreadable and reduces file size. 

I then checked our production website and noticed the message was gone. This is because we are using dist folder, in which the js code is minimized. 
Finally, I didn't make any changes to the code as Vite does that by default using esbuild: https://esbuild.github.io

Lead: **Sabrina**

### Change 6: Server Side Caching
There wasn't much of a difference when caching from the server side on the client itself. However, when running on port 3000, I observed a significant difference: the first fetch was relatively slow, but following fetches were much faster. This happened because the application was able to read from the server-side cache rather than querying the database again. 

Lead: **Mahek**
Link:
- Caching to the DB: https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams/teamhoangmaheksabrina/520-project-patel-nguyen-giroux/-/blob/staging/Server/utils/cache-db.js?ref_type=heads
- Cache object: https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams/teamhoangmaheksabrina/520-project-patel-nguyen-giroux/-/blob/staging/Server/utils/cache.js?ref_type=heads


## Conclusion

Overall, caching had the greatest impact, both server-side and browser-side. Before adding caching we had a score of 45-57, so seeing that now is a huge improvement. From this experience, we learned:

**Not all tools improved performance as well**: while some of our changes had noticeable effects, for others it was harder to see any impact that'd justify using them.

**Issues aren't always easily spotted**: depending on our network speed and computers, we often saw different load times which made it harder to tell how our performance was. Tools like Lighthouse performance, the network tab, 

