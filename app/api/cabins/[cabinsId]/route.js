export async function GET(request, {params}) {
    console.log(request);
    console.log(params);
    return Response.json({test: "Test"})
}

// export async function POST(req, res) {
//
// }
//
// export async function PUT(req, res) {
//
// }
//
// export async function DELETE(req, res) {
// }