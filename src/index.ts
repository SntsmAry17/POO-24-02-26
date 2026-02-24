// import * as readline from "readline";
// class notas {
//     private nt: readline.Interface;
//     constructor()
//  {
//     this.nt = readline.createInterface({
//         input: process.stdin.
//         output: process.stdout
//     });
//    }
//    iniciar(): void {
//       this.pedirNota();
//    }
//    pedirNota(): void {
//       this.nt.question("Ingresar nota: ", (respuesta: string) => {
//          const numero = Number(respuesta);
//          this.evaluarNota(numero);
//          this.cerrar();
//       });
//    }
//    evaluarNota(numero: number): void{
//       if (numero === 10 && numero >=9) {
//          console.log("Excelente")
//       }else if(numero<9 && numero===7){
//          console.log("Bueno")
//       }else if (numero < 7 && numero ===6){
//          console.log("Regular")
//       }else {
//          console.log("reprobado")
//       }
//    }
//    cerrar():void{
//       this.nt.close();
//    }
// }

// const estudiante = new notas();
// estudiante.iniciar()





import * as readline from "readline";
class usuario {
    private dt: readline.Interface;
    constructor()
 {
    this.dt = readline.createInterface({
        input: process.stdin.
        output: process.stdout
    });
   }
   iniciar(): void {
      this.pedirNota();
   }
   pedirNota(): void {
      this.nt.question("Ingresar nota: ", (respuesta: string) => {
         const numero = Number(respuesta);
         this.evaluarNota(numero);
         this.cerrar();
      });
   }
   evaluarNota(numero: number): void{
      if (numero === 10 && numero >=9) {
         console.log("Excelente")
      }else if(numero<9 && numero===7){
         console.log("Bueno")
      }else if (numero < 7 && numero ===6){
         console.log("Regular")
      }else {
         console.log("reprobado")
      }
   }
   cerrar():void{
      this.nt.close();
   }
}

const estudiante = new notas();
estudiante.iniciar()