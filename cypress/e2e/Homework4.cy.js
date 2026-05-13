describe("HTTPBIN API Homework", ()=>{

it("TC01 GET isteği", ()=>{

cy.request('GET', 'https://httpbin.org/get')
.then((response)=>{

assert.equal(response.status,200);

})

})

it("TC02 GET response body kontrolü", ()=>{

cy.request('GET', 'https://httpbin.org/get')
.then((response)=>{

assert.equal(response.status,200);

cy.log("response body :::::::", JSON.stringify(response.body))

})

})

it("TC03 GET qs parametre kontrolü", ()=>{

cy.request({

method:'GET',
url:'https://httpbin.org/get',

qs:{
name:"Gulsah"
}

}).then((response)=>{

assert.equal(response.status,200);

cy.log(JSON.stringify(response.body))

})

})

it("TC04 GET user-agent kontrolü", ()=>{

cy.request('GET', 'https://httpbin.org/user-agent')
.then((response)=>{

assert.equal(response.status,200);

cy.log(JSON.stringify(response.body))

})

})

it("TC05 GET headers kontrolü", ()=>{

cy.request('GET', 'https://httpbin.org/headers')
.then((response)=>{

assert.equal(response.status,200);

cy.log(JSON.stringify(response.body))

})

})

it("TC06 POST isteği", ()=>{

cy.request({

method:'POST',
url:'https://httpbin.org/post',

body:{
name:"Gulsah",
job:"QA"
}

}).then((response)=>{

assert.equal(response.status,200);

cy.log(JSON.stringify(response.body))

})

})

it("TC07 POST body kontrolü", ()=>{

cy.request({

method:'POST',
url:'https://httpbin.org/post',

body:{
email:"test@test.com"
}

}).then((response)=>{

assert.equal(response.status,200);

cy.log(JSON.stringify(response.body))

})

})

it("TC08 Authorization header kontrolü", ()=>{

cy.request({

method:'GET',
url:'https://httpbin.org/headers',

headers:{
Authorization:"testtoken"
}

}).then((response)=>{

assert.equal(response.status,200);

cy.log(JSON.stringify(response.body))

})

})

it("TC09 Response duration kontrolü", ()=>{

cy.request('GET', 'https://httpbin.org/get')
.then((response)=>{

assert.equal(response.status,200);

expect(response.duration).to.be.lessThan(2000);

})

})

it("TC10 404 status kontrolü", ()=>{

cy.request({

method:'GET',
url:'https://httpbin.org/status/404',
failOnStatusCode:false

}).then((response)=>{

expect(response.status).to.eq(404);

})

})

})