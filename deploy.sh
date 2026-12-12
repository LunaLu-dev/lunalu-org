
  ng build --configuration production
  ssh -i "./key.pem" -p 22 webserver@10.0.2.172 "rm -rf /home/webserver/webserver/web/lunalu.org/www/dist"
  scp -i "./key.pem" -P 22 -r dist webserver@10.0.2.172:/home/webserver/webserver/web/lunalu.org/www/
  ssh -i "./key.pem" -p 22 webserver@10.0.2.172 "chmod 777 -R /home/webserver/webserver/web/lunalu.org/www/dist"
  echo "Done Webserver has been deployed to produsction server"

