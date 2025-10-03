exports.handler = async (event) => {
    const keyword = event.queryStringParameters?.keyword || "nothing";
    const name = "Sharanya Garipally"; // your name
    const responseMessage = `${name} says ${keyword}`;
    
    return {
        statusCode: 200,
        body: JSON.stringify({ message: responseMessage }),
    };
  };