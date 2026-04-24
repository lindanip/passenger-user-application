#!/bin/bash
set -e
IFS='|'

REACTCONFIG="{\
\"SourceDir\":\"src\",\
\"DistributionDir\":\"build\",\
\"BuildCommand\":\"npm run-script build\",\
\"StartCommand\":\"npm run-script start\"\
}"
AWSCLOUDFORMATIONCONFIG="{\
\"configLevel\":\"project\",\
\"useProfile\":false,\
\"profileName\":\"default\",\
\"accessKeyId\": $AWS_ACCESS_KEY,\
\"secretAccessKey\": $AWS_SECRET_ACCESS_KEY,\
\"region\":\"us-east-2\"\
}"
AMPLIFY="{\
\"projectName\":\"passengeruserapp\",\
\"appId\":\"d3ej2v94d0e96u\",\
\"envName\":\"dev\",\
\"defaultEditor\":\"code\"\
}"
FRONTEND="{\
\"frontend\":\"javascript\",\
\"framework\":\"react-native\",\
\"config\":$REACTCONFIG\
}"
PROVIDERS="{\
\"awscloudformation\":$AWSCLOUDFORMATIONCONFIG\
}"

echo "--- amplify pull AMPLIFY -------------------------------------------------------------------"
echo $AMPLIFY
echo "--- amplify pull FRONTEND -------------------------------------------------------------------"
echo $FRONTEND
echo "--- amplify pull PROVIDERS -------------------------------------------------------------------"
echo $PROVIDERS
echo "--- amplify pull Running the above -------------------------------------------------------------------"

amplify pull \
--amplify $AMPLIFY \
--frontend $FRONTEND \
--providers $PROVIDERS \
--yes

echo "--- amplify pull Done running the above -------------------------------------------------------------------"
