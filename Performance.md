# Performance of <!-- Project Title -->

## Introduction and Methodology

<!-- Briefly state how you gathered data about app performance, and in what environment 
(which browsers, what browser versions, what kind of device, OS,
width and height of viewport as reported in the console with `window.screen`) -->

To gather data about performance, we each used different devices:

- Sabrina:


- Hoang


- Mahek 

## Baseline Performance

<!-- Summarize initial results for each tool that you used. Did the tools
detect all the performance issues you see as a user? -->

React Profiler:
 - used to see when components are rendering and why
 - initially, MapEmissions was re-rendering each time it's parent did


Lighthouse Performance


Network Tab:
- used to see file load times and sizes

## Summary of Changes 

<!-- Briefly describe each change and the impact it had on performance (be specific). If there
was no performance improvement, explain why that might be the case -->

### Change 1: Compression

Lead: **Hoang**
Link: <!-- gitlab url to specific lines of code -->

### Change 2: Browser Caching

Lead: **Sabrina**
Link: <!-- gitlab url to specific lines of code -->


### Change 3: Memoize

Lead: **Hoang**
Link: <!-- gitlab url to specific lines of code -->

### Change 4: Server Side Caching

Lead: **Mahek**
Link: <!-- gitlab url to specific lines of code -->

### Change 5: Minify

Lead: **Sabrina**
Link: <!-- gitlab url to specific lines of code -->

### Change 6: Lazy Loading

Lead: **Mahek**
Link: <!-- gitlab url to specific lines of code -->

## Conclusion

<!-- Summarize which changes had the greatest impact, note any surprising results and list 2-3 main 
things you learned from this experience. -->

Overall, caching had the greatest impact, both server-side and browser-side. Currently on the Render deployment our Lighthouse Performance score is 84. Before we had a score of 57, so seeing that now is a huge improvement. From this experience, we learned:

- **Not all tools improve performance**
