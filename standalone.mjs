import fs from 'node:fs'
let html=fs.readFileSync('dist/index.html','utf8')
const js=fs.readFileSync('dist/'+html.match(/src="([^"]+js)"/)[1],'utf8').replaceAll('</script','<\\/script')
const css=fs.readFileSync('dist/'+html.match(/href="([^"]+css)"/)[1],'utf8')
html=html.replace(/<link [^>]+>/g,'').replace(/<script[^>]+><\/script>/,'').replace('</head>',()=>'<style>'+css+'</style></head>').replace('</body>',()=>'<script type="module">'+js+'</script></body>')
fs.writeFileSync('METROPOL.html',html)
