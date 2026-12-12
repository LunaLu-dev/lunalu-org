if ($args[0] -eq "--deploy")
{
  if ($args[1] -eq "--test")
  {
    ng build --configuration production
    ssh -i "./key.pem" -p 22 webserver@192.168.1.69 "rm -rf /home/webserver/webserver/web/testing.lunalu.org/www/dist"
    scp -i "./key.pem" -P 22 -r .\dist webserver@192.168.1.69:/home/webserver/webserver/web/testing.lunalu.org/www/
    ssh -i "./key.pem" -p 22 webserver@192.168.1.69 "chmod 777 -R /home/webserver/webserver/web/testing.lunalu.org/www/dist"
    Write-Output "Done Webserver has been deployed to test server"
  }
  elseif ($args[1] -eq "--prod")
  {
    ng build --configuration production
    ssh -i "./key.pem" -p 22 webserver@192.168.1.69 "rm -rf /home/webserver/webserver/web/lunalu.org/www/dist"
    scp -i "./key.pem" -P 22 -r .\dist webserver@192.168.1.69:/home/webserver/webserver/web/lunalu.org/www/
    ssh -i "./key.pem" -p 22 webserver@192.168.1.69 "chmod 777 -R /home/webserver/webserver/web/lunalu.org/www/dist"
    Write-Output "Done Webserver has been deployed to produsction server"
  }
  else
  {
    Write-Output "---Invalid Agument---";
    Write-Output "--test      |     Deploy to testing server"
    Write-Output "--prod      |     Deploy to production server"
  }

}
elseif($args[0] -eq "--build")
{
  ng build --configuration production
}
else
{
  Write-Output "---Invalid Agument---";
  Write-Output "--build     |     Build the project without deploying it to the server"
  Write-Output "--deploy    |     Deploy to the server"
}
