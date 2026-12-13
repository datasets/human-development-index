# Fact check: human-development-index

Claims (README lede, "What stands out", Coverage and Caveats; datapackage.json description and chart title), all from UNDP's HDR 2026 series: the HDI fell in 129 of 192 countries (with values for both years) in 2020, two out of three, and in 76 of 192 in 2021; in no other year 1991-2025 did it fall in more than 38 countries (2009, of 185); in 2025 it fell in 7 (of 193). The world HDI fell only in 2020 (0.744 in 2019 to 0.741), then rose every year: 0.742 (2021), 0.754 (2022), 0.760 (2023), 0.763 (2024), 0.764 (2025). In 2025 Iceland was highest (0.975) and South Sudan lowest (0.410). 193 countries have a 2025 HDI; 145 have one in 1990, 192 from 2011 and 193 from 2023. data/hdi.csv has 54,665 rows.

"Fell" means the published three-decimal value is strictly lower than the previous year's; only `entity_type` = country rows, only countries with a value in both years.

Recompute (run in the dataset root):

```sh
node -e 'const L=require("fs").readFileSync("data/hdi.csv","utf8").trim().split("\n").slice(1).map(l=>{const m=l.match(/^([^,]*),("(?:[^"]|"")*"|[^,]*),([^,]*),([^,]*),([^,]*),([^,]*)$/);return{iso3:m[1],country:m[2].replace(/^"|"$/g,""),type:m[3],year:+m[4],ind:m[5],v:+m[6]}});const Y=Math.max(...L.map(x=>x.year));const H=L.filter(x=>x.ind=="hdi");const g=new Map(H.map(x=>[x.iso3+"|"+x.year,x.v]));const C=[...new Set(H.filter(x=>x.type=="country").map(x=>x.iso3))];const fell={};for(let y=1991;y<=Y;y++){let n=0,f=0;for(const c of C){const a=g.get(c+"|"+(y-1)),b=g.get(c+"|"+y);if(a!==undefined&&b!==undefined){n++;if(b<a)f++}}fell[y]=[f,n]}const other=Object.entries(fell).filter(([y])=>y!="2020"&&y!="2021").sort((a,b)=>b[1][0]-a[1][0])[0];const W=[];for(let y=1990;y<=Y;y++)W.push([y,g.get("ZZK.WORLD|"+y)]);const l=H.filter(x=>x.type=="country"&&x.year==Y).sort((a,b)=>b.v-a.v);const cov=y=>C.filter(c=>g.has(c+"|"+y)).length;console.log(JSON.stringify({lastYear:Y,fell2020:fell[2020],fell2021:fell[2021],fellLast:fell[Y],maxOtherYear:other,worldFallYears:W.filter((w,i)=>i&&w[1]<W[i-1][1]).map(w=>w[0]),world:W.filter(w=>w[0]>=2019),top:l.slice(0,2).map(x=>[x.country,x.v]),bottom:l.slice(-2).map(x=>[x.country,x.v]),countriesLast:l.length,coverage:{1990:cov(1990),2010:cov(2010),2011:cov(2011),2022:cov(2022),2023:cov(2023)},rows:L.length,fellByYear:Object.fromEntries(Object.entries(fell).map(([y,v])=>[y,v[0]]))}))'
```

Output:

```
{"lastYear":2025,"fell2020":[129,192],"fell2021":[76,192],"fellLast":[7,193],"maxOtherYear":["2009",[38,185]],"worldFallYears":[2020],"world":[[2019,0.744],[2020,0.741],[2021,0.742],[2022,0.754],[2023,0.76],[2024,0.763],[2025,0.764]],"top":[["Iceland",0.975],["Norway",0.973]],"bottom":[["Somalia",0.416],["South Sudan",0.41]],"countriesLast":193,"coverage":{"1990":145,"2010":191,"2011":192,"2022":192,"2023":193},"rows":54665,"fellByYear":{"1991":23,"1992":31,"1993":22,"1994":21,"1995":18,"1996":14,"1997":14,"1998":10,"1999":10,"2000":11,"2001":14,"2002":13,"2003":14,"2004":13,"2005":7,"2006":9,"2007":9,"2008":15,"2009":38,"2010":13,"2011":14,"2012":17,"2013":15,"2014":21,"2015":29,"2016":23,"2017":20,"2018":20,"2019":18,"2020":129,"2021":76,"2022":24,"2023":16,"2024":24,"2025":7}}
```

Things to check: a few values (e.g. ISL, SSD, ZZK.WORLD hdi 2019-2025) against the archived `archive/HDR26_Composite_indices_complete_time_series.csv` (Windows-1252); that aggregates (ZZ codes) are excluded from the counts; the licence quote against https://hdr.undp.org/terms-use; `node scripts/build.mjs` reruns and its HDI recompute check passes (max difference 0.0005).
