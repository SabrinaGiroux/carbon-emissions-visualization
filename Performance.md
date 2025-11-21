# Performance of 520-Web-Project-Hoang-Patel-Giroux

## Introduction and Methodology

<!-- Briefly state how you gathered data about app performance, and in what environment 
(which browsers, what browser versions, what kind of device, OS,
width and height of viewport as reported in the console with `window.screen`) -->

To gather data about performance, we each used different devices. 

## Baseline Performance

<!-- Summarize initial results for each tool that you used. Did the tools
detect all the performance issues you see as a user? -->

React Profiler:
 - used to see when components are rendering and why
 - initially, MapEmissions was re-rendering each time it's parent did


Lighthouse Performance
-

Network Tab:
- used to see file load times and sizes

## Summary of Changes 

### Change 1: Compression

Lead: **Hoang**\
Link: https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams/teamhoangmaheksabrina/520-project-patel-nguyen-giroux/-/commit/231596070ad5db82335d435593ad726487f790cc

### Change 2: Browser Caching

Lead: **Sabrina**\
Link: https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams/teamhoangmaheksabrina/520-project-patel-nguyen-giroux/-/commit/1f1d9bdb2c95f35bfd01c38e060d5960657c7588


### Change 3: Memoize

Lead: **Hoang**\
Link: https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams/teamhoangmaheksabrina/520-project-patel-nguyen-giroux/-/commit/6290f24e4d66c56c3607e55ce4c103e8c8cc92f9

### Change 4: Server Side Caching

Lead: **Mahek**\
Link: (https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams/teamhoangmaheksabrina/520-project-patel-nguyen-giroux/-/commit/cb3ebc4545922a063ed0264a138fa73ce220902c)

### Change 5: Minify

Lead: **Sabrina**\
Link: <!-- gitlab url to specific lines of code -->

### Change 6: Lazy Loading

Lead: **Mahek**\
Link: <!-- gitlab url to specific lines of code -->

## Conclusion

Overall, caching had the greatest impact, both server-side and browser-side. Currently on the Render deployment our Lighthouse Performance score is 84. Before we had a score of 57, so seeing that now is a huge improvement. From this experience, we learned:

- **Not all tools improve performance as well**
- **Issues aren't always easily spotted**: depending on our network speed and computers, we often saw different load times which made it harder to tell how our performance was. Tools like Lighthouse performance, the network tab, 


