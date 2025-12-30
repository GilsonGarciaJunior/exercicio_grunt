module.exports = function(grunt) {
    grunt.initConfig({
        pkg: grunt.file.readJSON('package.json'),

        less: {
            development: {
                files: {
                    'dev/style/main.css': 'src/style/main.less'
                }
            },
            production: {
                options: {
                    compress: true,
                },
                files: {
                    'dist/style/main.min.css': 'src/style/main.less'
                }
            }
        },

        sass: {
            dist: {
                options:{
                    style: 'compressed'
                },
                files: {
                    'dist/style/main.min2.css': 'src/style/main.scss'
                }
            },
            development: {
                files: {
                    'dev/style/main2.css': 'src/style/main.scss'
                }
            }
        },

        concurrent: {
            target: ['less', 'sass']
        },

        watch: {
            less: {
                files: ['src/style/**/*.less'],
                tasks: ['less:development']
            },            
            sass: {
                files: ['src/style/**/*.scss'],
                tasks: ['sass']
            }
        },

        replace: {
            dev: {
                options: {
                    patterns: [
                        {
                            match: 'ENDERECO_DO_CSS',
                            replacement: './style/main.css'
                        }
                    ]
                },
                files: {
                    expand: true,
                    flatten: true,
                    src: ['src/index.html'],
                    dest: 'dev/'
                }
            }
        }
    })

    grunt.loadNpmTasks('grunt-contrib-less');
    grunt.loadNpmTasks('grunt-contrib-sass');
    grunt.loadNpmTasks('grunt-concurrent');
    grunt.loadNpmTasks('grunt-contrib-watch');
    grunt.loadNpmTasks('grunt-replace');

    grunt.registerTask('default', ['replace']);
    grunt.registerTask('build', ['less:production']);
}