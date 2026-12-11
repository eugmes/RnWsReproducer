React Native WebSocket Queue Reproducer
=======================================

Adjust websocket addresses in the [client](App.tsx) and [server](websocket-server/index.js)
before you start.

Start client on an Android device:

```
$ yarn android
```

Start the websocket server:

```
$ yarn start-server
```

Observe that the client reacts on *Press me* button presses.

Press the *Connect* button.

Observe that the client no longer reacts on *Press me* button presses, or reacts
with a significant delay.

Growing memory consumption can be checked by running the following command:

```
$ adb shell dumpsys meminfo -s com.rnwsreproducer | grep "TOTAL PSS"
```
