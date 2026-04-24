#! /usr/bin/bash

echo "--- mainscript echo env -------------------------------------------------------------------"
echo env 

echo "--- mainscript echo ls -la -------------------------------------------------------------------"
ls -la

echo "--- mainscript echo ls -la src -------------------------------------------------------------------"
ls -la src 

echo "--- mainscript echo ls -la amplify -------------------------------------------------------------------"
ls -la amplify

echo "--- mainscript echo ls -la amplify/backend -------------------------------------------------------------------"
ls -la amplify/backend

echo "--- mainscript download and unzip -------------------------------------------------------------------"
curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o "awscliv2.zip"
unzip awscliv2.zip
sudo ./aws/install

echo "--- mainscript aws version -------------------------------------------------------------------"
aws --version

echo "--- mainscript set access-key -------------------------------------------------------------------"
aws configure set aws_access_key_id $AWS_ACCESS_KEY

echo "--- mainscript set secret key -------------------------------------------------------------------"
aws configure set aws_secret_access_key $AWS_SECRET_ACCESS_KEY

echo "--- mainscript set region -------------------------------------------------------------------"
aws configure set default.region us-east-2

echo "--- mainscript set output -------------------------------------------------------------------"
aws configure set default.output json

echo "--- mainscript install amplify -------------------------------------------------------------------"
npm install -g @aws-amplify/cli

echo "--- mainscript echo ls -la ~/.aws  -------------------------------------------------------------------"
ls -la ~/.aws 

echo "--- mainscript cat ~/.aws/config  -------------------------------------------------------------------"
cat ~/.aws/config

echo "--- mainscript running amplify pull script -------------------------------------------------------------------"
sh scripts/amplify_pull.sh

echo "--- mainscript done -------------------------------------------------------------------"


# end
echo "--- end mainscript echo env -------------------------------------------------------------------"
echo env 

echo "--- end mainscript echo ls -la -------------------------------------------------------------------"
ls -la

echo "--- end mainscript echo ls -la src -------------------------------------------------------------------"
ls -la src 

echo "--- end mainscript echo ls -la amplify -------------------------------------------------------------------"
ls -la amplify

echo "--- last end mainscript echo ls -la amplify/backend -------------------------------------------------------------------"
ls -la amplify/backend