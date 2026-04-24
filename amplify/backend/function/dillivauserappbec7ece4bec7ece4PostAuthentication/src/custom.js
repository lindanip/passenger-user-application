/**
 * @type {import('@types/aws-lambda').APIGatewayProxyHandler}
 */

const aws = require('aws-sdk');
const dynamo = new aws.DynamoDB();

exports.handler = async (event, context) => {
  console.log("The event\n", event);

  if (!event.request.userAttributes.sub) {
    console.log("error, missing auth fields")
    // todo come back to this return
    context.done(null, { status: "error", data: "", errorMsg: "missing auth fields" });
    return;
  }

  const date = new Date();

  const params = {
    Item: {
      'id': { S: event.request.userAttributes.email },
      'name': { S: event.request.userAttributes.name },
      'family_name': { S: event.request.userAttributes.family_name },
      'email': { S: event.request.userAttributes.email },
      'phone_number': { S: event.request.userAttributes.phone_number },
      'user_status': { S: event.request.userAttributes['cognito:user_status'] },
      'phone_number_verified': { S: event.request.userAttributes.phone_number_verified },
      'createdAt': { S: date.toISOString() },
      'updatedAt': { S: date.toISOString() },
      'sub': { S: event.request.userAttributes.sub },
    },
    TableName: "passenger-users",
  }

  try {
    await dynamo.putItem(params).promise();
    console.log("success, user add to table");
  } catch (e) {
    console.log("error, adding user to table", e);
  }

  // todo come back to this return
  return event;
};