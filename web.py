#!/usr/bin/env python3
"""Mega Leecher web panel - entry point.

    python web.py                   start the panel
    python web.py address           show where the panel can be opened
    python web.py url               print the panel's main address only
    python web.py reset-password    forget the login; the next visit asks for a new one
"""

import sys

USAGE = __doc__.split("\n", 2)[2]


def main(args):
    command = args[0] if args else "serve"
    if command == "serve":
        from leecher.web.server import serve
        serve()
    elif command in ("address", "addresses"):
        from leecher.web import addresses
        print(addresses.banner())
    elif command == "url":
        from leecher.web import addresses
        print(addresses.best_url())
    elif command == "reset-password":
        from leecher.web import auth
        auth.reset()
        print("The web panel login has been removed.\n"
              "Open the panel in your browser to choose a new username and password.")
    else:
        print(USAGE)
        sys.exit(2)


if __name__ == "__main__":
    main(sys.argv[1:])
