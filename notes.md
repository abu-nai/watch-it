General
    when we run commands in nodeJS, we type "node index.js"
    'node' is the command and 'index.js' is the argument

Caporal
    require()
        the object returned from caporal represents the program we are putting together as opposed to representing the caporal library itself
    .argument
        args will be an object of all of the different arguments that were provided 

fs.promises.access()
    default purpose of .access is to verify whether or not a file exists on the hard drive. can also verify whether or not the user has permission to read or write to that file. if file does not exist or user does not have permissions, we will throw a new Error to notify.

Debounce
    // wrapping our arrow function in debounce() and setting a time interval (ms) limits how often we call the start function. we wait 100ms without seeing a new "add" before the function gets invoked.

Child Processes
    the differences between the functions center mainly around
        (1) whether the command that we provide to each is executed inside a shell and
            What is a SHELL?
                when we open up our terminal, we open up the terminal and the shell program, which is what actually takes the commands and text, interprets it, and uses it to execute some number of programs on our computer 
        (2) whether or not the output (stdio) from the processes created as passed to us in a STREAM or not
            What is a STREAM?
                A stream refers to how info from stdio of Child Process gets sent back to (Parent/Primary) Process
                    In this example, our parent process is the watchit func
                    If there is no stream, our child process is wired to the parent process. once the entire process is complete, all of the logs that the child process generated are outputted back to the parent process.
                    If there is a stream, child process is wired to parent process and every log or error is outputted back to the parent process immediately.
    at the end of the day, exec, execFile, and fork aren't really necessary and can be executed using spawn by passing in the correct options
    we can handle exec and execFile as if they were coming out of a stream through the Child Process that is created


    .exec (shell yes, stream no)
        when we call exec func and pass in a first arg (command <string>), a shell is created by nodeJS to take that arg and execute the first string
        useful for more complex files since we can utilise shell
    .execFile (shell no, stream no)
    .fork (shell no, stream yes)
        is used specifically to create a Process out of a JavaScript file
    .spawn (shell no, stream yes)
        when we call spawn, we create a Child Process object, which has its own functions
            
        first arg: call with a command to run, which is essentially the program
        second arg: optional; array of strings that are the args we want to provide to program
        third arg: optional; options object; can pass in a stdio property
            'inherit' - if that child process emits any log statements, take that info and pass it back to our prog automatically and show it inside our of program's log
    when we create a Child Process,
        stdin does not receive info from anything & stdout and stderr channels don't have anywhere to send their info to
        so purpose of { stdio: 'inherit' } is to take channels from Process and wire them to Child Process

stdio
    Terminal
    
    stdin, stdout, stderr channels
        standard in: receives info directly from terminal
        standard out: used to communicate any normal logs to the terminal
        standard error: used when we throw an error of any kind from process to the terminal
    Process
        every process we create has its own three separate channels
