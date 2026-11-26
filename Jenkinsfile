pipeline {
    agent any

    tools {
        nodejs 'NodeJS-20'   // nombre configurado en Manage Jenkins > Tools
    }

    stages {
        stage('1 - Clonar repositorio') {
            steps {
                checkout scm
            }
        }
        stage('2 - Instalar dependencias') {
            steps {
                sh 'node --version && npm --version'
                sh 'npm install'
            }
        }
        stage('3 - Ejecutar pruebas') {
            steps {
                sh 'npm test'
            }
        }
        stage('4 - Construir proyecto') {
            steps {
                sh 'npm run build'
            }
        }
        stage('5 - Simular despliegue') {
            steps {
                echo 'Despliegue realizado correctamente en ambiente de pruebas'
            }
        }
    }

    post {
        success { echo 'Pipeline finalizado con éxito' }
        failure { echo 'El pipeline falló, revisa los logs' }
    }
}
