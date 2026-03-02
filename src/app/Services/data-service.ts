// list of imports
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

//the injectable decorator is used to make this service available for dependency injection throughout the app
@Injectable({
  providedIn: 'root',
})
//this service is used to collect data from the jsonblob and openweathermap apis and return it as an observable
export class DataService {

  // this constructor is used to inject the HttpClient service into this service, which is used to make HTTP requests to the APIs
  constructor(private httpClient:HttpClient){}

// this collects the data from the jsonblob api and returns it as an observable
  GetStudentData():Observable<any>{
    return this.httpClient.get('https://api.jsonblob.com/019caf20-e1c5-7a6a-8874-b7934572156c');
  }

  // this collects the data from the openweathermap api and returns it as an observable
  GetweatherData():Observable<any>{
    return this.httpClient.get('http://api.openweathermap.org/data/2.5/weather?q=Galway&appid=6a66416403ed8e5e6e762cb8c261f303');
  }

  
}
