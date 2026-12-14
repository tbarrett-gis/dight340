---
title: "Mapping the Louvre's MNR Collection"
kind: "Maps & Spatial History"
projectUrl: "https://thomasbarrettgeospatial.com/projects/mnr-louvre-project/"
projectLinkText: "See the Full Project"
order: 2
color: yellow
place: Paris
lat: 48.8606
lng: 2.3376
cover:
  src: "../../assets/mnr/louvre-cover.jpg"
  alt: "The Louvre's glass pyramid and palace against a historical map of France"
  credit: "Thomas Barrett"
picturesCredit: "Thomas Barrett"
sources:
  - title: "MNR works, Louvre Collections"
    url: "https://collections.louvre.fr/en/album/1"
---

The [Musées Nationaux Récupération (MNR)](https://collections.louvre.fr/en/album/1) is a collection of roughly 1,700 works of art recovered in and around Germany at the end of the Second World War and returned to France, but never successfully reunited with their original owners. Rather than entering the Louvre's permanent collection, these pieces have been held in trust by French national museums ever since, on the chance a rightful claim is someday made. Out of personal curiosity, and to complete a final project for my cartographic design course, I decided to map this unique collection—not just where the art is now, but where it came from, what it is, and how it has moved over the centuries.

## Methods

The Louvre, to assist researchers, has exposed their artifact data online in JSON format, allowing researchers with some experience in developing open-source web crawlers the liberty of extracting helpful and large datasets for their own work. Because of this, I was able to expose the metadata for each remaining MNR piece under their care individually, export it, and then coalesce all that data into a single flat file. From there, I continued to work with the data and export further information about each piece's origins, dates, and provenance where possible, joining that information to my new dataset. It was from these variables that I was able to build the plethora of maps shown below. 

Most difficult during this process was accommodating changing borders across the centuries of time represented in the collection. In response, I hand-drafted dozens of area polygons from digitized historical maps in an attempt to accommodate all generalized and specific local regions represented in the collection (which you can see in the chorochromatic map pictured at the bottom). Fortunately, the MNR collection trends towards art "clusters," featuring several objects with similar backgrounds while having very few objects that are geographically unique or isolated by era. Even in those cases, polygons were constructed, allowing them to be plotted and leaving only data with unknown provenances. After defining the geographic landscape and consolidating all this data, I was able to construct the following maps:

## The Maps

**Flow of MNR Pieces, 1945 to Present.** This map traces the institutional path of the collection: the roughly 61,000 works recovered from Germany at the war's end, the process by which a small selection committee set aside the pieces that would become the MNR collection, and the subsequent loaning of those pieces from the Louvre out to museums across France. Arc thickness encodes how many pieces were loaned along each route, all while indicating that yes, the collection is still overwhelmingly concentrated in and around Paris.

![Map of MNR art distribution, showing loan routes radiating out from Paris to museums across France](../../assets/mnr/mnr-flow-map.png)
*Flow of MNR Pieces, 1945 to Present*

**MNR Collection by Type, per Country.** This proportional pie-chart map breaks down each country's pieces by object type (paintings, household objects, textiles, paper art, architectural ornaments, and sculptural/carved art), while the pie charts were also construed according to the size of the collection from that area. I did this in hopes of illustrating the sheer volume of art centered around Western European countries, while illustrating the ratios of each artifact type by country. Grouping the collection's raw categories down to six types made patterns readable that were nearly invisible in the original spreadsheet. Did you expect that most everything from Italy was a painting, or that virtually no paper art came from China? 

![Pie-chart map of the MNR collection by type, sized by total pieces per country](../../assets/mnr/mnr-pie-chart-map.png)
*MNR Collection by Type, per Country*

**MNR Art Types, Plotted Spatially.** I created this in direct response to the former map. Having noticed a pattern in certain art types by location I was curious if it was possible to create a dot-density map depicting art types by their origin with higher spatial resolution. I had noticed, after all, that some pieces of art had provenances as specific as their production cities, while others were general. In creating this map, I assigned all general pieces (art that lacked specific provenances beyond their country of origin) to their generalized polygons (ie. France, Italy) while others that were region- or city-based were constrained to those specific areas, as depicted in the chorochromatic map in my final poster. In doing so, I was able to produce a fascinating dot density map that vividly displayed places of origin I could've never seen otherwise—clusters of diverse art from Paris, tapestries from Aubusson, architectural pieces from Delft and Limoges, and so on. 

![Dot density map of MNR pieces by type across Europe and beyond](../../assets/mnr/mnr-dot-density-map.png)
*MNR Art Types, Plotted Spatially*

**MNR Art Pieces by Historical Era.** Because I was interested in art by historical era but didn't want to create another pie chart, I instead opted to create a "bar chart" map, which was helpful given that bar charts could effectively display the ratio of pieces by era rather than imply collection size. It was a deliberately different way to show what a pie chart could, but with a different twist, and even more useful for comparing proportions country-to-country at a glance. I didn't find myself favoring the pie or bar chart over the other; I instead found them to be different lenses through which to view this data.

![Bar chart map of MNR pieces by historical era, by country](../../assets/mnr/mnr-bar-chart-map.png)
*MNR Art Pieces by Historical Era*

## Reflections

Though this project was far beyond the scope of the class project (sorry Dr. Plewe, I couldn't help myself!), I was pleased to answer many of the curious questions that led me to the project in the first place. I had, after all, visited the Louvre for my first time just a few months before and it was really quite fun for me to be able to answer that pesky question... "If I mapped the whole collection, where did these pieces come from, and how did they get here?"

![Final MNR collection poster, combining all six thematic maps](../../assets/mnr/mnr-final-poster.png)
*Final Poster, Combining All Six Maps*

## How It Fits

**Thomas, still to write:**

- How does this project fit your definition of the digital humanities?
- Which kind of digital humanities does it show, and why does a map do that better than a spreadsheet?
- Why did you choose it for a friend who asks what you do for work?
